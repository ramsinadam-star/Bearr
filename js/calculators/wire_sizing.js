// Simplified NEC-based wire sizing selector (informational, verify with latest NEC)
(function(){
  const table = {
    copper: {
      '14 AWG': 20, '12 AWG': 25, '10 AWG': 35, '8 AWG': 50, '6 AWG': 65,
      '4 AWG': 85, '3 AWG': 100, '2 AWG': 115, '1 AWG': 130, '1/0 AWG': 150,
      '2/0 AWG': 175, '3/0 AWG': 200, '4/0 AWG': 230
    },
    aluminum: {
      '12 AWG': 20, '10 AWG': 30, '8 AWG': 40, '6 AWG': 50, '4 AWG': 65,
      '2 AWG': 90, '1/0 AWG': 120, '2/0 AWG': 135, '3/0 AWG': 155, '4/0 AWG': 180
    }
  };
  function suggest(material, amps, temp=75){
    const map = table[material];
    if(!map) return null;
    for (const [size, rating] of Object.entries(map)){
      if (amps <= rating) return {size, rating};
    }
    return {size: 'Larger than 4/0', rating: '—'};
  }
  window.BearrWireSizeSuggest = suggest;
})();