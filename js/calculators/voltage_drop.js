// Voltage drop calculator using approximate ohms/1000 ft values at 75°C
(function(){
  const ohms_per_1000ft = {
    copper: {
      '14 AWG': 3.07, '12 AWG': 1.93, '10 AWG': 1.21, '8 AWG': 0.764, '6 AWG': 0.491, '4 AWG': 0.308,
      '3 AWG': 0.245, '2 AWG': 0.194, '1 AWG': 0.154, '1/0 AWG': 0.122, '2/0 AWG': 0.097, '3/0 AWG': 0.077, '4/0 AWG': 0.061
    },
    aluminum: {
      '12 AWG': 3.06, '10 AWG': 1.92, '8 AWG': 1.21, '6 AWG': 0.764, '4 AWG': 0.491,
      '2 AWG': 0.308, '1/0 AWG': 0.194, '2/0 AWG': 0.154, '3/0 AWG': 0.122, '4/0 AWG': 0.097
    }
  };

  function calcVD(params){
    const {material, size, length_ft, current_a, system} = params;
    const R_per_1000 = ohms_per_1000ft[material]?.[size];
    if (!R_per_1000) return {ok:false, message:'Unknown size'};
    const R = R_per_1000 * (length_ft/1000);
    let vd_volts;
    if (system === '1ph') vd_volts = 2 * R * current_a;
    else vd_volts = Math.sqrt(3) * R * current_a;
    return {ok:true, vd_volts};
  }
  window.BearrVoltageDrop = calcVD;
})();