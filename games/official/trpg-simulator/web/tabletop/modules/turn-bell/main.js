Hooks.once('init', () => {
  game.settings.register('turn-bell', 'announce', {
    name: 'TurnBell.announce', scope: 'world', config: true, type: Boolean, default: true,
  });
});

Hooks.on('updateCombat', async (combat, changes, options, userId) => {
  if ((!('turn' in changes) && !('round' in changes)) || !combat.active) return;
  const current = combat.combatant;
  if (!current || current.hidden || current.token?.hidden) return;
  const content = game.i18n.format('TurnBell.turn', { round: combat.round, name: current.name });
  ui.notifications.info(content);
  if (!options.remote && game.user.id === userId && game.settings.get('turn-bell', 'announce')) {
    await ChatMessage.create({ content, speaker: { alias: '回合提醒' } });
  }
});
