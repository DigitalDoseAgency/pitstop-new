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
      "Creta": [
        { "fuel": "Petrol", "transmission": "Manual", "variant": "E 1.5 Petrol" },
        { "fuel": "Petrol", "transmission": "Automatic", "variant": "SX 1.4 Turbo" },
        { "fuel": "Diesel", "transmission": "Manual", "variant": "S+ 1.5 Diesel" },
        { "fuel": "Diesel", "transmission": "Automatic", "variant": "SX(O) 1.5 Diesel AT" }
      ],
      "Venue": [
        { "fuel": "Petrol", "transmission": "Manual", "variant": "S 1.2 Petrol" },
        { "fuel": "Petrol", "transmission": "Automatic", "variant": "SX(O) 1.0 Turbo DCT" },
        { "fuel": "Diesel", "transmission": "Manual", "variant": "SX(O) 1.5 Diesel" }
      ],
      "i20": [
        { "fuel": "Petrol", "transmission": "Automatic", "variant": "Asta IVT" },
        { "fuel": "Petrol", "transmission": "Manual", "variant": "Magna MT" },
        { "fuel": "Petrol", "transmission": "Automatic", "variant": "Asta(O) 1.0 Turbo DCT" }
      ],
      "Verna": [
        { "fuel": "Petrol", "transmission": "Manual", "variant": "EX" },
        { "fuel": "Petrol", "transmission": "Automatic", "variant": "SX(O) AT" }
      ],
      "Grand i10 Nios": [
        { "fuel": "Petrol", "transmission": "Manual", "variant": "Era" },
        { "fuel": "Petrol", "transmission": "Automatic", "variant": "Asta AMT" },
        { "fuel": "CNG", "transmission": "Manual", "variant": "Magna CNG" }
      ],
      "Aura": [
        { "fuel": "Petrol", "transmission": "Manual", "variant": "E" },
        { "fuel": "Petrol", "transmission": "Automatic", "variant": "SX AMT" },
        { "fuel": "CNG", "transmission": "Manual", "variant": "S CNG" }
      ],
      "Alcazar": [
        { "fuel": "Petrol", "transmission": "Manual", "variant": "Prestige 7 Seater" },
        { "fuel": "Petrol", "transmission": "Automatic", "variant": "Platinum (O) 6 Seater" },
        { "fuel": "Diesel", "transmission": "Manual", "variant": "Platinum Diesel" },
        { "fuel": "Diesel", "transmission": "Automatic", "variant": "Signature (O) Diesel AT" }
      ],
      "Exter": [
        { "fuel": "Petrol", "transmission": "Manual", "variant": "EX" },
        { "fuel": "Petrol", "transmission": "Automatic", "variant": "SX AMT" },
        { "fuel": "CNG", "transmission": "Manual", "variant": "S CNG" }
      ],
      "Venue N Line": [
        { "fuel": "Petrol", "transmission": "Manual", "variant": "N6 iMT" },
        { "fuel": "Petrol", "transmission": "Automatic", "variant": "N8 DCT" }
      ],
      "i20 N Line": [
        { "fuel": "Petrol", "transmission": "Manual", "variant": "N6 MT" },
        { "fuel": "Petrol", "transmission": "Automatic", "variant": "N8 DCT" }
      ],
      "Tucson": [
        { "fuel": "Petrol", "transmission": "Automatic", "variant": "Platinum 2WD" },
        { "fuel": "Diesel", "transmission": "Automatic", "variant": "Signature 2WD" },
        { "fuel": "Diesel", "transmission": "Automatic", "variant": "Signature (O) 4WD" }
      ],
      "Kona Electric": [
        { "fuel": "Electric", "transmission": "Automatic", "variant": "Premium" },
        { "fuel": "Electric", "transmission": "Automatic", "variant": "Long Range" }
      ],
      "IONIQ 5": [
        { "fuel": "Electric", "transmission": "Automatic", "variant": "Long Range RWD" },
        { "fuel": "Electric", "transmission": "Automatic", "variant": "Long Range AWD" }
      ],
      "Creta N Line": [
        { "fuel": "Petrol", "transmission": "Manual", "variant": "N8 MT" },
        { "fuel": "Petrol", "transmission": "Automatic", "variant": "N10 DCT" }
      ]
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

  "bikes": {
    "Bajaj": {
      "Pulsar": {
        "Pulsar NS200": [{ fuel: "Petrol", transmission: "Manual" }],
        "Pulsar 150": [{ fuel: "Petrol", transmission: "Manual" }],
        "Pulsar 220 F": [{ fuel: "Petrol", transmission: "Manual" }],
        "Pulsar N250": [{ fuel: "Petrol", transmission: "Manual" }],
        "Pulsar RS200": [{ fuel: "Petrol", transmission: "Manual" }],
        "Pulsar NS400z": [{ fuel: "Petrol", transmission: "Manual" }],
      },
      "Dominar": {
        "Dominar 400": [{ fuel: "Petrol", transmission: "Manual" }],
        "Dominar 250": [{ fuel: "Petrol", transmission: "Manual" }],
      },
      "Avenger": {
        "Avenger Cruise 220": [{ fuel: "Petrol", transmission: "Manual" }],
        "Avenger 160 Street": [{ fuel: "Petrol", transmission: "Manual" }],
      },
      "Platina": {
        "Platina 100": [{ fuel: "Petrol", transmission: "Manual" }],
        "Platina 110": [{ fuel: "Petrol", transmission: "Manual" }],
      },
      "CT": {
        "CT 110X": [{ fuel: "Petrol", transmission: "Manual" }],
      },
    },
    "Hero MotoCorp": {
      "Splendor": {
        "Splendor Plus": [{ fuel: "Petrol", transmission: "Manual" }],
        "Splendor Plus XTEC": [{ fuel: "Petrol", transmission: "Manual" }],
      },
      "HF": {
        "HF Deluxe": [{ fuel: "Petrol", transmission: "Manual" }],
        "HF 100": [{ fuel: "Petrol", transmission: "Manual" }],
      },
      "Xtreme": {
        "Xtreme 160R": [{ fuel: "Petrol", transmission: "Manual" }],
        "Xtreme 160R 4V": [{ fuel: "Petrol", transmission: "Manual" }],
        "XTREME 125R": [{ fuel: "Petrol", transmission: "Manual" }],
      },
      "Xpulse": {
        "Xpulse 200T": [{ fuel: "Petrol", transmission: "Manual" }],
        "Xpulse 200 4V": [{ fuel: "Petrol", transmission: "Manual" }],
      },
      "Maestro": {
        "Maestro Edge 125": [{ fuel: "Petrol", transmission: "Automatic" }],
      },
      "Vida": {
        "Vida V1 Pro": [{ fuel: "Electric", transmission: "Automatic" }],
      },
    },
    "Royal Enfield": {
      "Classic": {
        "Classic 350": [{ fuel: "Petrol", transmission: "Manual" }],
      },
      "Hunter": {
        "Hunter 350": [{ fuel: "Petrol", transmission: "Manual" }],
      },
      "Meteor": {
        "Meteor 350": [{ fuel: "Petrol", transmission: "Manual" }],
      },
      "Bullet": {
        "Bullet 350": [{ fuel: "Petrol", transmission: "Manual" }],
      },
      "Himalayan": {
        "Himalayan": [{ fuel: "Petrol", transmission: "Manual" }],
      },
      "650 Twins": {
        "Continental GT 650": [{ fuel: "Petrol", transmission: "Manual" }],
        "Interceptor 650": [{ fuel: "Petrol", transmission: "Manual" }],
        "Super Meteor 650": [{ fuel: "Petrol", transmission: "Manual" }],
      },
    },
    "TVS": {
      "Apache": {
        "Apache RTR 160": [{ fuel: "Petrol", transmission: "Manual" }],
        "Apache RTR 200 4V": [{ fuel: "Petrol", transmission: "Manual" }],
        "Apache RR 310": [{ fuel: "Petrol", transmission: "Manual" }],
      },
      "Jupiter": {
        "Jupiter 110": [{ fuel: "Petrol", transmission: "Automatic" }],
        "Jupiter 125": [{ fuel: "Petrol", transmission: "Automatic" }],
      },
      "iQube": {
        "iQube Electric": [{ fuel: "Electric", transmission: "Automatic" }],
      },
      "Raider": {
        "Raider 125": [{ fuel: "Petrol", transmission: "Manual" }],
      },
      "Ronin": {
        "Ronin": [{ fuel: "Petrol", transmission: "Manual" }],
      },
      "NTORQ": {
        "NTORQ 125": [{ fuel: "Petrol", transmission: "Automatic" }],
      },
    },
    "Honda": {
      "Activa": {
        "Activa 6G": [{ fuel: "Petrol", transmission: "Automatic" }],
        "Activa 125": [{ fuel: "Petrol", transmission: "Automatic" }],
      },
      "Shine": {
        "Shine 100": [{ fuel: "Petrol", transmission: "Manual" }],
        "Shine 125": [{ fuel: "Petrol", transmission: "Manual" }],
      },
      "CB": {
        "CB Unicorn": [{ fuel: "Petrol", transmission: "Manual" }],
        "CB 350": [{ fuel: "Petrol", transmission: "Manual" }],
        "CB 200X": [{ fuel: "Petrol", transmission: "Manual" }],
      },
      "SP": {
        "SP 125": [{ fuel: "Petrol", transmission: "Manual" }],
        "SP 160": [{ fuel: "Petrol", transmission: "Manual" }],
      },
      "Dio": {
        "Dio": [{ fuel: "Petrol", transmission: "Automatic" }],
      },
    },
    "Yamaha": {
      "FZ": {
        "FZ-S V3": [{ fuel: "Petrol", transmission: "Manual" }],
        "FZ-X": [{ fuel: "Petrol", transmission: "Manual" }],
        "FZ-S V4 DLX": [{ fuel: "Petrol", transmission: "Manual" }],
      },
      "R Series": {
        "R15 V4": [{ fuel: "Petrol", transmission: "Manual" }],
        "R15M": [{ fuel: "Petrol", transmission: "Manual" }],
      },
      "MT": {
        "MT-15": [{ fuel: "Petrol", transmission: "Manual" }],
      },
      "Aerox": {
        "Aerox 155": [{ fuel: "Petrol", transmission: "Automatic" }],
      },
      "Fascino": {
        "Fascino 125": [{ fuel: "Petrol", transmission: "Automatic" }],
      },
    },
    "Suzuki": {
      "Access": {
        "Access 125": [{ fuel: "Petrol", transmission: "Automatic" }],
      },
      "Burgman": {
        "Burgman Street": [{ fuel: "Petrol", transmission: "Automatic" }],
      },
      "Gixxer": {
        "Gixxer SF": [{ fuel: "Petrol", transmission: "Manual" }],
        "Gixxer SF 250": [{ fuel: "Petrol", transmission: "Manual" }],
        "Gixxer 155": [{ fuel: "Petrol", transmission: "Manual" }],
      },
      "V-Strom": {
        "V-Strom SX": [{ fuel: "Petrol", transmission: "Manual" }],
      },
      "Hayabusa": {
        "Hayabusa": [{ fuel: "Petrol", transmission: "Manual" }],
      },
    },
    "KTM": {
      "Duke": {
        "200 Duke": [{ fuel: "Petrol", transmission: "Manual" }],
        "250 Duke": [{ fuel: "Petrol", transmission: "Manual" }],
        "390 Duke": [{ fuel: "Petrol", transmission: "Manual" }],
        "1290 Super Duke R": [{ fuel: "Petrol", transmission: "Manual" }],
      },
      "RC": {
        "RC 200": [{ fuel: "Petrol", transmission: "Manual" }],
        "RC 390": [{ fuel: "Petrol", transmission: "Manual" }],
      },
      "Adventure": {
        "250 Adventure": [{ fuel: "Petrol", transmission: "Manual" }],
        "390 Adventure": [{ fuel: "Petrol", transmission: "Manual" }],
      },
    },
    "Jawa": {
      "Jawa 42": {
        "Jawa 42 Dual Channel": [{ fuel: "Petrol", transmission: "Manual" }],
        "Jawa 42 Bobber": [{ fuel: "Petrol", transmission: "Manual" }],
      },
      "Jawa 350": {
        "Jawa 350": [{ fuel: "Petrol", transmission: "Manual" }],
      },
      "Jawa Perak": {
        "Jawa Perak": [{ fuel: "Petrol", transmission: "Manual" }],
      },
    },
  },
};


export default dummyModels;
