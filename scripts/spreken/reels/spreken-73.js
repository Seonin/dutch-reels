reel({
  title: 'Op de boerderij',
  q: 'Dit zijn dieren op een boerderij. Welke dieren ziet u? En wat vindt u van deze dieren?',
  a: 'Ik zie een koe,|een kip|en een varken.|Ik vind het nuttige dieren,|_want_ de koe geeft melk|en de kip legt eieren.|Het varken vind ik grappig,|_want_ het staat in de modder.',
  hint: ['Ik zie …', 'De kip …', 'Het varken …'],
  pics: 3, show: [1, 2, 3, 0, 1, 2, 3, 3],
  see: ['a cow', 'a chicken with eggs', 'a pig in the mud'],
  scenes: [
    later('a cow'),
    later('a chicken with eggs'),
    later('a pig in the mud'),
  ],
});
