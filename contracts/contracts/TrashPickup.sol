// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {FHE, euint32, euint16, externalEuint32, externalEuint16} from "@fhevm/solidity/lib/FHE.sol";
import {ZamaEthereumConfig} from "@fhevm/solidity/config/ZamaConfig.sol";

/// @title TrashPickupChain - Privacy-preserving environmental action DApp
/// @notice Users can submit encrypted trash pickup records with location and count data
/// @dev Uses FHEVM to encrypt sensitive data (count and region) while allowing encrypted statistics
contract TrashPickup is ZamaEthereumConfig {
    /// @notice Structure for a single pickup log entry
    struct PickupLog {
        euint16 encryptedCount;      // Encrypted garbage count (1-50)
        euint32 encryptedRegion;     // Encrypted region code
        uint256 timestamp;            // Plain timestamp (not sensitive)
    }

    /// @notice User's pickup logs (encrypted)
    mapping(address => PickupLog[]) public userLogs;
    
    /// @notice Last submission time per user (for 24h cooldown)
    mapping(address => uint256) public lastSubmitTime;
    
    /// @notice Total submission count per user (plain, for NFT eligibility)
    mapping(address => uint256) public totalSubmissions;
    
    /// @notice Current streak (consecutive days) per user (plain)
    mapping(address => uint256) public streak;
    
    /// @notice Last submission date (day number) per user (for streak calculation)
    mapping(address => uint256) public lastSubmissionDay;
    
    /// @notice Global encrypted total count (for anonymous statistics)
    euint32 public globalEncryptedTotal;
    
    /// @notice Encrypted totals per region (for heatmap visualization)
    mapping(uint32 => euint32) public encryptedRegionTotals;
    
    /// @notice Total number of submissions globally (plain, for public stats)
    uint256 public globalSubmissionCount;

    /// @notice Badge types
    enum BadgeType {
        Bronze,  // 1 day
        Silver,  // 1 day
        Gold     // 1 day
    }

    /// @notice Badge status per user
    mapping(address => mapping(BadgeType => bool)) public userBadges;

    /// @notice Event emitted when a pickup is submitted
    event PickupSubmitted(
        address indexed user,
        uint256 timestamp,
        uint256 submissionIndex
    );

    /// @notice Event emitted when streak is updated
    event StreakUpdated(address indexed user, uint256 newStreak);

    /// @notice Event emitted when a badge is claimed
    event BadgeClaimed(address indexed user, BadgeType badgeType);

    /// @notice Submit a trash pickup record with encrypted data
    /// @param encryptedCount External encrypted count (1-50)
    /// @param encryptedCountProof Proof for encrypted count
    /// @param encryptedRegion External encrypted region code
    /// @param encryptedRegionProof Proof for encrypted region
    /// @dev Enforces 24-hour cooldown and updates encrypted statistics
    function submitPickup(
        externalEuint16 encryptedCount,
        bytes calldata encryptedCountProof,
        externalEuint32 encryptedRegion,
        bytes calldata encryptedRegionProof
    ) external {
        // Check 24-hour cooldown
        require(
            block.timestamp - lastSubmitTime[msg.sender] >= 24 hours,
            "TrashPickup: Already submitted today"
        );

        // Convert external encrypted data to internal euint types
        euint16 count = FHE.fromExternal(encryptedCount, encryptedCountProof);
        euint32 region = FHE.fromExternal(encryptedRegion, encryptedRegionProof);

        // Store the encrypted log entry
        userLogs[msg.sender].push(PickupLog({
            encryptedCount: count,
            encryptedRegion: region,
            timestamp: block.timestamp
        }));

        // Update encrypted global statistics
        globalEncryptedTotal = FHE.add(globalEncryptedTotal, FHE.asEuint32(count));
        
        // Extract region ID from encrypted region (we need to decrypt it for mapping key)
        // Note: In practice, we might need a different approach for region mapping
        // For now, we'll use a simplified approach where region is stored encrypted
        // and decryption happens on the frontend
        
        // Update plain statistics
        lastSubmitTime[msg.sender] = block.timestamp;
        totalSubmissions[msg.sender]++;
        globalSubmissionCount++;

        // Calculate streak
        uint256 currentDay = block.timestamp / 1 days;
        uint256 lastDay = lastSubmissionDay[msg.sender];
        
        if (lastDay == 0) {
            // First submission
            streak[msg.sender] = 1;
        } else if (currentDay == lastDay) {
            // Same day (shouldn't happen due to cooldown, but handle gracefully)
            // Keep current streak
        } else if (currentDay == lastDay + 1) {
            // Consecutive day
            streak[msg.sender] += 1;
            emit StreakUpdated(msg.sender, streak[msg.sender]);
        } else {
            // Streak broken
            streak[msg.sender] = 1;
            emit StreakUpdated(msg.sender, 1);
        }
        
        lastSubmissionDay[msg.sender] = currentDay;

        // ACL: Allow contract to use encrypted data for future operations
        FHE.allowThis(count);
        FHE.allowThis(region);
        
        // ACL: Allow user to decrypt their own data
        FHE.allow(count, msg.sender);
        FHE.allow(region, msg.sender);
        
        // ACL: Allow user to decrypt global total (for statistics)
        FHE.allow(globalEncryptedTotal, msg.sender);

        emit PickupSubmitted(msg.sender, block.timestamp, userLogs[msg.sender].length - 1);
    }

    /// @notice Get user's encrypted logs count
    /// @param user User address
    /// @return Count of logs
    function getUserLogCount(address user) external view returns (uint256) {
        return userLogs[user].length;
    }

    /// @notice Get a specific encrypted log entry
    /// @param user User address
    /// @param index Log index
    /// @return log The encrypted log entry
    function getEncryptedLog(address user, uint256 index) 
        external 
        view 
        returns (PickupLog memory log) 
    {
        require(index < userLogs[user].length, "TrashPickup: Invalid log index");
        return userLogs[user][index];
    }

    /// @notice Get all encrypted logs for a user
    /// @param user User address
    /// @return logs Array of encrypted log entries
    function getEncryptedLogs(address user) 
        external 
        view 
        returns (PickupLog[] memory logs) 
    {
        return userLogs[user];
    }

    /// @notice Get user statistics (plain data)
    /// @param user User address
    /// @return totalSubs Total submissions
    /// @return currentStreak Current streak in days
    /// @return lastTime Last submission timestamp
    function getUserStats(address user)
        external
        view
        returns (
            uint256 totalSubs,
            uint256 currentStreak,
            uint256 lastTime
        )
    {
        return (
            totalSubmissions[user],
            streak[user],
            lastSubmitTime[user]
        );
    }

    /// @notice Check if user can submit (24h cooldown check)
    /// @param user User address
    /// @return canSubmitNow True if user can submit now
    /// @return timeRemaining Seconds remaining until next submission allowed
    function canSubmit(address user)
        external
        view
        returns (bool canSubmitNow, uint256 timeRemaining)
    {
        uint256 lastTime = lastSubmitTime[user];
        if (lastTime == 0) {
            return (true, 0);
        }
        
        uint256 elapsed = block.timestamp - lastTime;
        if (elapsed >= 24 hours) {
            return (true, 0);
        }
        
        timeRemaining = 24 hours - elapsed;
        return (false, timeRemaining);
    }

    /// @notice Check which badges a user can claim
    /// @param user User address
    /// @return canClaimBronze True if can claim bronze (1 day)
    /// @return canClaimSilver True if can claim silver (1 day)
    /// @return canClaimGold True if can claim gold (1 day)
    /// @return hasBronze True if already has bronze
    /// @return hasSilver True if already has silver
    /// @return hasGold True if already has gold
    function getUserBadgeStatus(address user)
        external
        view
        returns (
            bool canClaimBronze,
            bool canClaimSilver,
            bool canClaimGold,
            bool hasBronze,
            bool hasSilver,
            bool hasGold
        )
    {
        hasBronze = userBadges[user][BadgeType.Bronze];
        hasSilver = userBadges[user][BadgeType.Silver];
        hasGold = userBadges[user][BadgeType.Gold];

        // All badges unlock at 1 day streak
        bool hasOneDayStreak = streak[user] >= 1;

        canClaimBronze = hasOneDayStreak && !hasBronze;
        canClaimSilver = hasOneDayStreak && !hasSilver;
        canClaimGold = hasOneDayStreak && !hasGold;
    }

    /// @notice Claim a badge based on streak achievement
    /// @param badgeType The badge type to claim (0=Bronze, 1=Silver, 2=Gold)
    /// @dev All badges unlock at 1 day streak
    function claimBadge(BadgeType badgeType) external {
        require(
            streak[msg.sender] >= 1,
            "TrashPickup: Need at least 1 day streak to claim badge"
        );
        require(
            !userBadges[msg.sender][badgeType],
            "TrashPickup: Badge already claimed"
        );

        userBadges[msg.sender][badgeType] = true;
        emit BadgeClaimed(msg.sender, badgeType);
    }
}

