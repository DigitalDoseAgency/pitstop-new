const dummyModels = {
  cars: {
    Toyota: {
      Fortuner: [
        { fuel: "Petrol", transmission: "Automatic", variant: "4*2 AT 2.7 PETROL" },
        { fuel: "Diesel", transmission: "Manual", variant: "4*4 MT 2.8 DIESEL" },
        { fuel: "Diesel", transmission: "Automatic", variant: "4*2 AT 2.8 DIESEL" },
        { fuel: "Petrol", transmission: "Manual", variant: "4*2 MT 2.7 PETROL" },
      ],
      "Innova Crysta": [
        { fuel: "Diesel", transmission: "Automatic", variant: "2.4 ZX AT" },
        { fuel: "Diesel", transmission: "Manual", variant: "2.4 GX MT" },
        { fuel: "Petrol", transmission: "Manual", variant: "2.7 GX MT" },
      ],
      RUMION: [
        { fuel: "Petrol", transmission: "Manual", variant: "1.5L VXI" },
        { fuel: "CNG", transmission: "Manual", variant: "1.5L S CNG MT" },
      ],
      "Urban Crusier Taisor": [
        { fuel: "Petrol", transmission: "Automatic", variant: "1.0L Turbo AT" },
        { fuel: "Petrol", transmission: "Manual", variant: "1.2L G MT" },
      ],
      Glanza: [
        { fuel: "Petrol", transmission: "Manual", variant: "E MT" },
        { fuel: "Petrol", transmission: "Automatic", variant: "V AT" },
      ],
    },

    Maruti: {
      Swift: [
        { fuel: "Petrol", transmission: "Manual", variant: "LXI" },
        { fuel: "Petrol", transmission: "Manual", variant: "VXI" },
        { fuel: "Petrol", transmission: "Automatic", variant: "ZXI" },
        { fuel: "CNG", transmission: "Manual", variant: "VXI CNG" },
      ],
      Baleno: [
        { fuel: "Petrol", transmission: "Manual", variant: "Delta" },
        { fuel: "Petrol", transmission: "Automatic", variant: "Alpha CVT" },
        { fuel: "CNG", transmission: "Manual", variant: "Zeta CNG" },
      ],
      Alto: [
        { fuel: "Petrol", transmission: "Manual", variant: "STD" },
        { fuel: "CNG", transmission: "Manual", variant: "LXI CNG" },
      ],
      Dzire: [
        { fuel: "Petrol", transmission: "Automatic", variant: "ZXI AMT" },
        { fuel: "Petrol", transmission: "Manual", variant: "VXI MT" },
        { fuel: "CNG", transmission: "Manual", variant: "VXI CNG" },
      ],
      Ertiga: [
        { fuel: "Petrol", transmission: "Manual", variant: "LXI" },
        { fuel: "CNG", transmission: "Manual", variant: "VXI CNG" },
        { fuel: "Petrol", transmission: "Automatic", variant: "ZXI AT" },
      ],
      "Vitara Brezza": [
        { fuel: "Petrol", transmission: "Manual", variant: "LXI" },
        { fuel: "Petrol", transmission: "Automatic", variant: "ZXI Plus AT" },
      ],
    },

    Hyundai: {
      Creta: [
        { fuel: "Petrol", transmission: "Manual", variant: "E 1.5 Petrol" },
        { fuel: "Petrol", transmission: "Automatic", variant: "SX 1.4 Turbo" },
        { fuel: "Diesel", transmission: "Manual", variant: "S+ 1.5 Diesel" },
        { fuel: "Diesel", transmission: "Automatic", variant: "SX(O) 1.5 Diesel AT" },
      ],
      Venue: [
        { fuel: "Petrol", transmission: "Manual", variant: "S 1.2 Petrol" },
        { fuel: "Petrol", transmission: "Automatic", variant: "SX(O) 1.0 Turbo DCT" },
        { fuel: "Diesel", transmission: "Manual", variant: "SX(O) 1.5 Diesel" },
      ],
      i20: [
        { fuel: "Petrol", transmission: "Automatic", variant: "Asta IVT" },
        { fuel: "Petrol", transmission: "Manual", variant: "Magna MT" },
        { fuel: "Petrol", transmission: "Automatic", variant: "Asta(O) 1.0 Turbo DCT" },
      ],
      Verna: [
        { fuel: "Petrol", transmission: "Manual", variant: "EX" },
        { fuel: "Petrol", transmission: "Automatic", variant: "SX(O) AT" },
      ],
    },

    Tata: {
      Nexon: [
        { fuel: "Petrol", transmission: "Manual", variant: "XM+" },
        { fuel: "Petrol", transmission: "Automatic", variant: "XZA+ (S)" },
        { fuel: "Electric", transmission: "Automatic", variant: "Nexon EV Prime XZ+" },
        { fuel: "Diesel", transmission: "Manual", variant: "XZ+ Diesel" },
      ],
      Punch: [
        { fuel: "Petrol", transmission: "Manual", variant: "Pure" },
        { fuel: "Petrol", transmission: "Automatic", variant: "Accomplished AMT" },
        { fuel: "CNG", transmission: "Manual", variant: "Punch iCNG" },
        { fuel: "Electric", transmission: "Automatic", variant: "Punch EV LR" },
      ],
      Tiago: [
        { fuel: "Petrol", transmission: "Manual", variant: "XE" },
        { fuel: "Electric", transmission: "Automatic", variant: "Tiago EV XE" },
        { fuel: "CNG", transmission: "Manual", variant: "XTA CNG" },
      ],
      Harrier: [
        { fuel: "Diesel", transmission: "Manual", variant: "XE" },
        { fuel: "Diesel", transmission: "Automatic", variant: "XZA+" },
      ],
    },
   
    Mahindra: {
      Thar: [
        { fuel: "Diesel", transmission: "Manual", variant: "LX Hard Top" },
        { fuel: "Petrol", transmission: "Automatic", variant: "LX Convertible Top AT" },
        { fuel: "Petrol", transmission: "Manual", variant: "AX Optional" },
      ],
      XUV700: [
        { fuel: "Petrol", transmission: "Automatic", variant: "AX5 Petrol AT" },
        { fuel: "Diesel", transmission: "Manual", variant: "AX7 Diesel MT" },
        { fuel: "Diesel", transmission: "Automatic", variant: "AX7L Diesel AT" },
      ],
      Scorpio: [
        { fuel: "Diesel", transmission: "Manual", variant: "S11" },
        { fuel: "Diesel", transmission: "Automatic", variant: "N Z8 AT" },
      ],
      Bolero: [
        { fuel: "Diesel", transmission: "Manual", variant: "B4" },
        { fuel: "Diesel", transmission: "Manual", variant: "B6 (O)" },
      ],
    },

    Honda: {
      City: [
        { fuel: "Petrol", transmission: "Manual", variant: "V MT" },
        { fuel: "Petrol", transmission: "Automatic", variant: "ZX CVT" },
        { fuel: "Hybrid", transmission: "Automatic", variant: "ZX e:HEV" },
      ],
      Amaze: [
        { fuel: "Petrol", transmission: "Manual", variant: "E MT" },
        { fuel: "Petrol", transmission: "Automatic", variant: "VX CVT" },
      ],
      "Elevate": [
        { fuel: "Petrol", transmission: "Manual", variant: "SV" },
        { fuel: "Petrol", transmission: "Automatic", variant: "ZX CVT" },
      ],
    },
   
    Kia: {
      Seltos: [
        { fuel: "Petrol", transmission: "Manual", variant: "HTE" },
        { fuel: "Diesel", transmission: "Automatic", variant: "GTX+ AT" },
        { fuel: "Petrol", transmission: "Automatic", variant: "HTX IVT" },
        { fuel: "Diesel", transmission: "Manual", variant: "HTX MT" },
      ],
      Sonet: [
        { fuel: "Petrol", transmission: "Manual", variant: "HTK+" },
        { fuel: "Diesel", transmission: "Automatic", variant: "GTX+ DCT" },
        { fuel: "Petrol", transmission: "Automatic", variant: "HTX IMT" },
      ],
      Carens: [
        { fuel: "Petrol", transmission: "Manual", variant: "Premium" },
        { fuel: "Diesel", transmission: "Automatic", variant: "Luxury Plus AT" },
      ],
    },
    
    Nissan: {
      Magnite: [
        { fuel: "Petrol", transmission: "Manual", variant: "XE" },
        { fuel: "Petrol", transmission: "Automatic", variant: "XV CVT" },
        { fuel: "Petrol", transmission: "Manual", variant: "Turbo XV Premium" },
      ],
      Kicks: [
        { fuel: "Petrol", transmission: "Manual", variant: "XL" },
        { fuel: "Petrol", transmission: "Automatic", variant: "XV Pre CVT" },
      ],
    },
    
    Skoda: {
      Slavia: [
        { fuel: "Petrol", transmission: "Manual", variant: "Active 1.0 TSI MT" },
        { fuel: "Petrol", transmission: "Automatic", variant: "Style 1.5 TSI AT" },
      ],
      Kushaq: [
        { fuel: "Petrol", transmission: "Manual", variant: "Active 1.0 TSI MT" },
        { fuel: "Petrol", transmission: "Automatic", variant: "Style 1.5 TSI AT" },
      ],
    },
    
    MG: {
      Hector: [
        { fuel: "Petrol", transmission: "Manual", variant: "Style MT" },
        { fuel: "Petrol", transmission: "Automatic", variant: "Sharp CVT" },
        { fuel: "Diesel", transmission: "Manual", variant: "Smart MT" },
      ],
      Astor: [
        { fuel: "Petrol", transmission: "Manual", variant: "Style MT" },
        { fuel: "Petrol", transmission: "Automatic", variant: "Sharp CVT" },
      ],
      "ZS EV": [
        { fuel: "Electric", transmission: "Automatic", variant: "Excite" },
        { fuel: "Electric", transmission: "Automatic", variant: "Exclusive" },
      ],
    },
  },
  
  bikes: {
    Bajaj: [
      { fuel: "Petrol", transmission: "Manual", variant: "Pulsar NS200" },
      { fuel: "Petrol", transmission: "Manual", variant: "Dominar 400" },
      { fuel: "Petrol", transmission: "Manual", variant: "Avenger Cruise 220" },
    ],
    Hero: [
      { fuel: "Petrol", transmission: "Manual", variant: "Splendor Plus" },
      { fuel: "Petrol", transmission: "Manual", variant: "HF Deluxe" },
      { fuel: "Petrol", transmission: "Manual", variant: "Xtreme 160R" },
    ],
    "Royal Enfield": [
      { fuel: "Petrol", transmission: "Manual", variant: "Classic 350" },
      { fuel: "Petrol", transmission: "Manual", variant: "Hunter 350" },
      { fuel: "Petrol", transmission: "Manual", variant: "Meteor 350" },
    ],
    TVS: [
      { fuel: "Petrol", transmission: "Manual", variant: "Apache RTR 160" },
      { fuel: "Petrol", transmission: "Automatic", variant: "Jupiter" },
      { fuel: "Electric", transmission: "Automatic", variant: "iQube Electric" },
    ],
    Suzuki: [
      { fuel: "Petrol", transmission: "Automatic", variant: "Access 125" },
      { fuel: "Petrol", transmission: "Manual", variant: "Gixxer SF" },
      { fuel: "Petrol", transmission: "Automatic", variant: "Burgman Street" },
    ],
    Yamaha: [
      { fuel: "Petrol", transmission: "Manual", variant: "FZ-S V3" },
      { fuel: "Petrol", transmission: "Manual", variant: "MT-15" },
      { fuel: "Petrol", transmission: "Manual", variant: "R15M" },
    ],
  },
};

export default dummyModels;
