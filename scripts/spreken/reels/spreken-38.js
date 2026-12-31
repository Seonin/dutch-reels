reel({
  title: 'De deur is dicht',
  q: 'Wat is er gebeurd? Wat moet hij nu doen?',
  a: 'De man *heeft* de deur dichtgedaan,|_maar_ hij *is* zijn sleutels vergeten.|Ze *liggen* nog binnen.|Hij *moet* nu een slotenmaker bellen,|_want_ hij *kan* de deur niet zelf openmaken.',
  hint: ['De man heeft …', 'Hij moet nu …', 'want …'],
  pics: 1,
  see: ['a man outside a closed door, behind the window his keys lie on a table'],
  scenes: [
    (t) => flat(0, 0, 860, 620, '#b5684a') + [...Array(12)].map((_, r) => [...Array(8)].map((_, i) => (((r * 5 + i * 3) % 4) ? '' : ln(`M${i * 120 + (r % 2) * 60 - 20} ${22 + r * 42}h54`, '#97523a', 6))).join('')).join('') + flat(0, 490, 860, 130, '#c4bba9') + ln('M0 490h860')
      + ding.deur(190, 500, 1.3, C.navy) + zet(190, 506, 1, rect(-130, 0, 260, 20, '#d8d0be', 3))
      + zet(650, 260, 1, rect(-150, -170, 300, 300, C.paper, 4) + rect(-132, -152, 264, 264, '#f7dfa8', 2) + path('M-132-152h50q-4 90-50 130zM132-152h-50q4 90 50 130z', C.teal) + rect(-132, 22, 264, 90, C.brown) + ln('M-132 34h264', '#d9b184', 5) + rect(-162, 122, 324, 20, '#d8d0be', 3))
      + zet(706, 306, 1.2, ding.sleutels(), 78)
      + spiegel(366, 542, 1.24, wie('man3', { style: 'bald', hair: HAAR.zwart, beard: 0, shirt: C.paper, das: C.red, mouth: 'sad', brow: -1, arm2: [88 + Math.sin(t * 5), 10], arm: [26 + 3 * Math.sin(t * 4), 104 + 3 * Math.cos(t * 4)] })),
  ],
});
