reel({
  title: 'Voor een verjaardag',
  q: 'Wat ziet u? Wat kunt u ermee doen op een verjaardag?',
  a: 'Ik zie een cadeau,|slingers|en een taart met kaarsjes.|Ik geef het cadeau aan mijn vriend,|_want_ hij is jarig.|De slingers hang ik op in de woonkamer|en de taart eten we samen op.',
  hint: ['Ik zie …', 'De slingers …', 'De taart …'],
  pics: 3, show: [1, 2, 3, 1, 1, 2, 3],
  see: ['a present', 'party garlands', 'a cake with candles'],
  scenes: [
    later('a present'),
    later('party garlands'),
    later('a cake with candles'),
  ],
});
