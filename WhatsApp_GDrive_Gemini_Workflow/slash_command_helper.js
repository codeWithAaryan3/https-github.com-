// Slash Command Helper for WhatsApp-style text parsing
function parseSlashCommand(input) {
    const parts = input.trim().split(" ");
    const command = parts[0].toUpperCase();
    const args = parts.slice(1);
    return { command, args };
}

module.exports = parseSlashCommand;