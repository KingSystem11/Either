/**
 * Provides a central way to fetch bot metrics.
 * This helper is sharding-ready.
 */
module.exports = {
    async getGuildCount(client) {
        if (client.shard) {
            // Future-proofing for sharding
            const results = await client.shard.fetchClientValues('guilds.cache.size');
            return results.reduce((acc, guildCount) => acc + guildCount, 0);
        }
        // Current single-process implementation
        return client.guilds.cache.size;
    }
};