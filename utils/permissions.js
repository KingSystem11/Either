// Centralized permission checking
const { PermissionFlagsBits } = require('discord.js');

module.exports = {
    /**
     * Check if a member can use a command
     * @param {GuildMember} member - The member to check
     * @param {Object} command - The command object
     * @param {Object} guildConfig - Guild config from database
     * @returns {boolean} - Whether the member can use the command
     */
    canUseCommand(member, command, guildConfig) {
        // Check command-level restrictions first
        if (command.ownerOnly) {
            const BOT_OWNER_ID = process.env.BOT_OWNER_ID;
            return member.id === BOT_OWNER_ID;
        }

        if (command.devOnly) {
            const BOT_OWNER_ID = process.env.BOT_OWNER_ID;
            return member.id === BOT_OWNER_ID;
        }

        // Check staff-level commands
        if (command.staffOnly) {
            return this.isStaff(member, guildConfig);
        }

        // All other commands are available to everyone
        return true;
    },

    /**
     * Check if a member is staff (owner, admin, or has staff role)
     * @param {GuildMember} member - The member to check
     * @param {Object} guildConfig - Guild config from database
     * @returns {boolean} - Whether the member is staff
     */
    isStaff(member, guildConfig) {
        if (!member || !member.guild) return false;

        // Guild owner
        if (member.id === member.guild.ownerId) return true;

        // Administrator permission
        if (member.permissions.has(PermissionFlagsBits.Administrator)) return true;

        // Staff role (if configured)
        if (guildConfig?.staff_role_id && member.roles.cache.has(guildConfig.staff_role_id)) {
            return true;
        }

        return false;
    },

    /**
     * Check if a member is owner (guild owner or bot owner)
     * @param {GuildMember} member - The member to check
     * @returns {boolean} - Whether the member is owner
     */
    isOwner(member) {
        const BOT_OWNER_ID = process.env.BOT_OWNER_ID;
        return member.id === member.guild.ownerId || member.id === BOT_OWNER_ID;
    },
};
