
    // ============ Galileo GDS State Machine ============
    class GalileoState {
      constructor() {
        this.session = {
          signedIn: false,
          agentId: null,
          pcc: 'DEMO123',
          duty: 'AGT',
          signInTime: null
        };
        this.pnr = {
          recordLocator: null,
          elements: {
            phone: null,
            names: [],
            itinerary: [],
            ticketing: { tlDate: null, tlTime: null, status: 'NO' },
            receivedFrom: null,
            remarks: [],
            ssrs: [],
            pricing: null,
            tickets: []
          },
          isSaved: false,
          isModified: false,
          history: []
        };
        this.availability = {
          lastSearch: null,
          results: [],
          origin: null,
          destination: null,
          date: null,
          airlinePref: null,
          timePref: null,
          cabinClass: null,
          isReturn: false,
          returnDate: null
        };
        this.fareQuote = {
          lastQuote: null,
          results: [],
          origin: null,
          destination: null,
          date: null,
          airlinePref: null,
          cabinClass: null,
          currency: 'GBP'
        };
        this.transaction = {
          inProgress: false,
          pendingElements: []
        };
        this.queue = {
          currentQueue: 0,
          currentCategory: 0,
          pnrs: this.generateMockQueuePNRs()
        };
      }

      generateMockQueuePNRs() {
        const pnrs = {};
        for (let q = 0; q <= 9; q++) {
          pnrs[q] = {
            0: [{ recLoc: 'XYZ789', name: 'BROWN/TOM' }, { recLoc: 'DEF456', name: 'WILSON/JANE' }, { recLoc: 'GHI123', name: 'DAVIS/MIKE' }],
            1: [{ recLoc: 'JKL456', name: 'MILLER/SUE' }],
            2: [{ recLoc: 'MNO789', name: 'TAYLOR/BOB' }, { recLoc: 'PQR012', name: 'ANDERSON/LISA' }],
            3: [],
            4: [{ recLoc: 'STU345', name: 'THOMAS/ANN' }],
            5: [],
            6: [],
            7: [{ recLoc: 'VWX678', name: 'MARTIN/PAUL' }],
            8: [],
            9: []
          };
        }
        return pnrs;
      }

      getNextQueuePNR(queueNum, category = 0) {
        const queue = this.queue.pnrs[queueNum];
        if (queue && queue[category] && queue[category].length > 0) {
          return queue[category].shift();
        }
        return null;
      }

      addToQueue(queueNum, category, pnr) {
        if (!this.queue.pnrs[queueNum]) this.queue.pnrs[queueNum] = {};
        if (!this.queue.pnrs[queueNum][category]) this.queue.pnrs[queueNum][category] = [];
        this.queue.pnrs[queueNum][category].push(pnr);
      }

      generateRecordLocator() {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        let result = '';
        for (let i = 0; i < 6; i++) {
          result += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return result;
      }

      addHistory(action) {
        const timestamp = new Date().toLocaleTimeString('en-GB', { hour12: false, hour: '2-digit', minute: '2-digit' });
        this.pnr.history.push({ time: timestamp, action });
      }
    }

    class FareEngine {
      constructor() {
        // Base fares by route (round-trip in base currency)
        this.baseFares = {
          'LON-NYC': { Y: 845, B: 625, M: 545, H: 485, Q: 425, K: 375, W: 585, E: 525, G: 465, C: 1850, D: 1650, J: 1450, Z: 1250, F: 3200, A: 2800, P: 2400 },
          'LHR-JFK': { Y: 1250, B: 950, M: 825, H: 750, Q: 650, K: 580, W: 890, E: 790, G: 700, C: 2800, D: 2500, J: 2200, Z: 1900, F: 4800, A: 4200, P: 3600 },
          'LON-LAX': { Y: 980, B: 720, M: 630, H: 560, Q: 490, K: 430, W: 680, E: 610, G: 540, C: 2100, D: 1850, J: 1650, Z: 1400, F: 3600, A: 3100, P: 2700 },
          'LHR-DXB': { Y: 650, B: 480, M: 420, H: 370, Q: 320, K: 280, W: 450, E: 400, G: 350, C: 1450, D: 1250, J: 1100, Z: 950, F: 2600, A: 2200, P: 1900 },
          'DXB-SIN': { Y: 480, B: 350, M: 300, H: 260, Q: 220, K: 190, W: 320, E: 280, G: 250, C: 980, D: 850, J: 750, Z: 650, F: 1800, A: 1550, P: 1300 },
          'SIN-LHR': { Y: 720, B: 530, M: 460, H: 410, Q: 350, K: 310, W: 500, E: 440, G: 390, C: 1580, D: 1380, J: 1200, Z: 1050, F: 2850, A: 2450, P: 2100 },
          'LON-SYD': { Y: 1350, B: 980, M: 850, H: 750, Q: 650, K: 570, W: 920, E: 820, G: 730, C: 2950, D: 2600, J: 2300, Z: 2000, F: 5200, A: 4500, P: 3900 },
          'LON-HKG': { Y: 890, B: 650, M: 570, H: 500, Q: 440, K: 390, W: 610, E: 540, G: 480, C: 1950, D: 1700, J: 1500, Z: 1300, F: 3400, A: 2950, P: 2550 },
          'LON-SFO': { Y: 920, B: 680, M: 590, H: 520, Q: 450, K: 400, W: 640, E: 570, G: 510, C: 2000, D: 1750, J: 1550, Z: 1350, F: 3500, A: 3000, P: 2600 },
          'LON-YYZ': { Y: 780, B: 570, M: 500, H: 440, Q: 380, K: 340, W: 540, E: 480, G: 430, C: 1700, D: 1500, J: 1300, Z: 1150, F: 2900, A: 2500, P: 2150 },
          'LHR-MAD': { Y: 180, B: 130, M: 110, H: 95, Q: 80, K: 70, W: 125, E: 110, G: 95, C: 450, D: 400, J: 350, Z: 300, F: 850, A: 720, P: 620 },
          'LHR-CDG': { Y: 150, B: 110, M: 95, H: 80, Q: 70, K: 60, W: 105, E: 90, G: 80, C: 380, D: 340, J: 300, Z: 260, F: 720, A: 620, P: 530 },
          'LHR-FRA': { Y: 160, B: 120, M: 100, H: 85, Q: 75, K: 65, W: 110, E: 95, G: 85, C: 400, D: 360, J: 320, Z: 280, F: 750, A: 650, P: 560 },
          'LHR-AMS': { Y: 140, B: 100, M: 85, H: 75, Q: 65, K: 55, W: 100, E: 85, G: 75, C: 360, D: 320, J: 280, Z: 240, F: 700, A: 600, P: 510 },
          'LHR-FCO': { Y: 200, B: 145, M: 125, H: 110, Q: 95, K: 85, W: 140, E: 125, G: 110, C: 500, D: 440, J: 390, Z: 340, F: 950, A: 820, P: 700 },
          'LHR-BCN': { Y: 190, B: 135, M: 115, H: 100, Q: 85, K: 75, W: 130, E: 115, G: 100, C: 480, D: 420, J: 370, Z: 320, F: 900, A: 770, P: 660 },
          'NYC-LAX': { Y: 420, B: 310, M: 270, H: 230, Q: 200, K: 180, W: 290, E: 260, G: 230, C: 950, D: 850, J: 750, Z: 650, F: 1650, A: 1400, P: 1200 },
          'JFK-SFO': { Y: 450, B: 330, M: 290, H: 250, Q: 210, K: 190, W: 310, E: 280, G: 240, C: 1000, D: 900, J: 800, Z: 700, F: 1750, A: 1500, P: 1280 },
          'LAX-HNL': { Y: 380, B: 280, M: 240, H: 210, Q: 180, K: 160, W: 260, E: 230, G: 200, C: 850, D: 750, J: 650, Z: 570, F: 1500, A: 1300, P: 1100 },
          'DXB-BKK': { Y: 350, B: 250, M: 220, H: 190, Q: 165, K: 145, W: 240, E: 210, G: 185, C: 780, D: 680, J: 600, Z: 520, F: 1400, A: 1200, P: 1000 },
          'SIN-BKK': { Y: 180, B: 130, M: 110, H: 95, Q: 80, K: 70, W: 125, E: 110, G: 95, C: 420, D: 370, J: 330, Z: 290, F: 750, A: 650, P: 560 },
          'HKG-TYO': { Y: 320, B: 230, M: 200, H: 175, Q: 150, K: 130, W: 220, E: 195, G: 170, C: 720, D: 630, J: 550, Z: 480, F: 1300, A: 1100, P: 950 },
        };

        // Passenger type multipliers
        this.paxMultipliers = {
          ADT: 1.0,
          CHD: 0.75,
          INF: 0.10,
          YTH: 0.90,
          STU: 0.85
        };

        // Tax rates by country/region
        this.taxRates = {
          'GB': 0.15,  // UK
          'US': 0.12,  // USA
          'AE': 0.05,  // UAE
          'SG': 0.07,  // Singapore
          'HK': 0.03,  // Hong Kong
          'JP': 0.08,  // Japan
          'AU': 0.10,  // Australia
          'CA': 0.13,  // Canada
          'EU': 0.18,  // EU average
          'DEFAULT': 0.10
        };

        // Currency mapping
        this.routeCurrency = {
          'LON': 'GBP', 'LHR': 'GBP', 'LGW': 'GBP', 'STN': 'GBP', 'LTN': 'GBP', 'LCY': 'GBP',
          'NYC': 'USD', 'JFK': 'USD', 'EWR': 'USD', 'LAX': 'USD', 'SFO': 'USD', 'MIA': 'USD', 'ORD': 'USD', 'DFW': 'USD', 'ATL': 'USD', 'SEA': 'USD',
          'DXB': 'AED', 'AUH': 'AED', 'SHJ': 'AED',
          'SIN': 'SGD', 'KUL': 'MYR', 'BKK': 'THB', 'CGK': 'IDR', 'MNL': 'PHP',
          'HKG': 'HKD', 'TYO': 'JPY', 'HND': 'JPY', 'NRT': 'JPY', 'ICN': 'KRW', 'PEK': 'CNY', 'PVG': 'CNY',
          'SYD': 'AUD', 'MEL': 'AUD', 'BNE': 'AUD', 'PER': 'AUD', 'AKL': 'NZD',
          'YYZ': 'CAD', 'YVR': 'CAD', 'YUL': 'CAD',
          'MAD': 'EUR', 'BCN': 'EUR', 'CDG': 'EUR', 'ORY': 'EUR', 'FRA': 'EUR', 'MUC': 'EUR', 'AMS': 'EUR', 'FCO': 'EUR', 'MXP': 'EUR', 'ZRH': 'CHF', 'VIE': 'EUR', 'CPH': 'DKK', 'ARN': 'SEK', 'OSL': 'NOK', 'HEL': 'EUR', 'WAW': 'PLN', 'PRG': 'CZK', 'BUD': 'HUF', 'IST': 'TRY', 'TLV': 'ILS', 'CAI': 'EGP', 'JNB': 'ZAR', 'CPT': 'ZAR',
          'GRU': 'BRL', 'EZE': 'ARS', 'SCL': 'CLP', 'LIM': 'PEN', 'BOG': 'COP', 'MEX': 'MXN', 'CUN': 'MXN', 'PTY': 'PAB', 'HAV': 'CUP', 'SJO': 'CRC', 'PTY': 'PAB',
          'DEFAULT': 'USD'
        };
      }

      getRouteKey(origin, destination) {
        // Normalize airport codes to city codes where applicable
        const cityMap = {
          'LHR': 'LON', 'LGW': 'LON', 'STN': 'LON', 'LTN': 'LON', 'LCY': 'LON',
          'JFK': 'NYC', 'EWR': 'NYC', 'LGA': 'NYC',
          'HND': 'TYO', 'NRT': 'TYO',
          'ORY': 'CDG', 'CDG': 'PAR', // Simplified
        };
        const o = cityMap[origin] || origin;
        const d = cityMap[destination] || destination;
        return `${o}-${d}`;
      }

      getCurrency(origin) {
        return this.routeCurrency[origin] || this.routeCurrency['DEFAULT'];
      }

      getTaxRate(origin) {
        const countryMap = {
          'LON': 'GB', 'LHR': 'GB', 'LGW': 'GB', 'STN': 'GB', 'LTN': 'GB', 'LCY': 'GB',
          'NYC': 'US', 'JFK': 'US', 'EWR': 'US', 'LAX': 'US', 'SFO': 'US', 'MIA': 'US', 'ORD': 'US', 'DFW': 'US', 'ATL': 'US', 'SEA': 'US',
          'DXB': 'AE', 'AUH': 'AE', 'SHJ': 'AE',
          'SIN': 'SG', 'KUL': 'MY', 'BKK': 'TH', 'CGK': 'ID', 'MNL': 'PH',
          'HKG': 'HK', 'TYO': 'JP', 'HND': 'JP', 'NRT': 'JP', 'ICN': 'KR', 'PEK': 'CN', 'PVG': 'CN',
          'SYD': 'AU', 'MEL': 'AU', 'BNE': 'AU', 'PER': 'AU', 'AKL': 'NZ',
          'YYZ': 'CA', 'YVR': 'CA', 'YUL': 'CA',
          'MAD': 'EU', 'BCN': 'EU', 'CDG': 'EU', 'ORY': 'EU', 'FRA': 'EU', 'MUC': 'EU', 'AMS': 'EU', 'FCO': 'EU', 'MXP': 'EU', 'ZRH': 'CH', 'VIE': 'EU', 'CPH': 'EU', 'ARN': 'EU', 'OSL': 'EU', 'HEL': 'EU', 'WAW': 'EU', 'PRG': 'EU', 'BUD': 'EU', 'IST': 'TR', 'TLV': 'IL', 'CAI': 'EG', 'JNB': 'ZA', 'CPT': 'ZA',
          'GRU': 'BR', 'EZE': 'AR', 'SCL': 'CL', 'LIM': 'PE', 'BOG': 'CO', 'MEX': 'MX', 'CUN': 'MX', 'PTY': 'PA', 'HAV': 'CU', 'SJO': 'CR',
        };
        const country = countryMap[origin] || 'DEFAULT';
        return this.taxRates[country] || this.taxRates['DEFAULT'];
      }

      calculateFare(origin, destination, cabinClass, paxType = 'ADT', isReturn = true, date = null) {
        const routeKey = this.getRouteKey(origin, destination);
        const reverseKey = `${destination}-${origin}`.replace(/^(LON|NYC|TYO|PAR)-/, (m) => m === 'LON-' ? 'LON-' : m === 'NYC-' ? 'NYC-' : m === 'TYO-' ? 'TYO-' : 'PAR-');

        const baseFareMap = this.baseFares[routeKey] || this.baseFares[reverseKey] || this.baseFares['LON-NYC'];
        const baseFare = baseFareMap[cabinClass] || baseFareMap['Y'] || 500;

        const multiplier = this.paxMultipliers[paxType] || 1.0;
        let fare = baseFare * multiplier;

        // Apply seasonal adjustments (simplified)
        if (date) {
          const month = new Date(date).getMonth();
          // Peak season: June-August, December
          if ([5, 6, 7, 11].includes(month)) fare *= 1.15;
          // Shoulder: April-May, September-October
          else if ([3, 4, 8, 9].includes(month)) fare *= 1.05;
        }

        const currency = this.getCurrency(origin);
        const taxRate = this.getTaxRate(origin);
        const tax = Math.round(fare * taxRate);
        const total = fare + tax;

        return {
          baseFare: Math.round(fare),
          tax: tax,
          total: total,
          currency: currency,
          fareBasis: this.getFareBasis(cabinClass, isReturn),
          routeKey: routeKey
        };
      }

      getFareBasis(cabinClass, isReturn) {
        const basisMap = {
          'F': 'F', 'A': 'A', 'P': 'P',
          'C': 'C', 'D': 'D', 'J': 'J', 'Z': 'Z',
          'W': 'W', 'E': 'E', 'G': 'G',
          'Y': 'Y', 'B': 'B', 'M': 'M', 'H': 'H', 'Q': 'Q', 'K': 'K', 'L': 'L', 'V': 'V', 'T': 'T'
        };
        const basis = basisMap[cabinClass] || 'Y';
        return isReturn ? `${basis}RT` : `${basis}OW`;
      }

      getFareRules(fareBasis) {
        const baseClass = fareBasis.charAt(0);
        const isReturn = fareBasis.includes('RT');
        const isOneWay = fareBasis.includes('OW');

        const rules = {
          'F': { ap: 0, minStay: 0, maxStay: '1Y', changes: 'FREE', refund: 'FULL', endorsement: 'FIRST CLASS' },
          'A': { ap: 7, minStay: 0, maxStay: '1Y', changes: 'FREE', refund: 'FULL', endorsement: 'FIRST CLASS DISCOUNT' },
          'P': { ap: 14, minStay: 3, maxStay: '1Y', changes: 'FEE 50', refund: 'FEE 100', endorsement: 'FIRST CLASS ADV PURCHASE' },
          'C': { ap: 0, minStay: 0, maxStay: '1Y', changes: 'FREE', refund: 'FULL', endorsement: 'BUSINESS CLASS' },
          'D': { ap: 14, minStay: 3, maxStay: '1Y', changes: 'FEE 75', refund: 'FEE 150', endorsement: 'BUSINESS CLASS ADV PURCHASE' },
          'J': { ap: 21, minStay: 7, maxStay: '1Y', changes: 'FEE 100', refund: 'FEE 200', endorsement: 'BUSINESS CLASS DISCOUNT' },
          'Z': { ap: 30, minStay: 7, maxStay: '6M', changes: 'FEE 150', refund: 'NON-REFUNDABLE', endorsement: 'BUSINESS CLASS PROMO' },
          'W': { ap: 14, minStay: 3, maxStay: '1Y', changes: 'FEE 50', refund: 'FEE 100', endorsement: 'PREMIUM ECONOMY' },
          'E': { ap: 21, minStay: 3, maxStay: '1Y', changes: 'FEE 75', refund: 'FEE 150', endorsement: 'PREMIUM ECONOMY ADV PURCHASE' },
          'G': { ap: 30, minStay: 7, maxStay: '6M', changes: 'FEE 100', refund: 'NON-REFUNDABLE', endorsement: 'PREMIUM ECONOMY PROMO' },
          'Y': { ap: 14, minStay: 3, maxStay: '1Y', changes: 'FEE 50', refund: 'NON-REFUNDABLE', endorsement: 'ECONOMY FULL FARE' },
          'B': { ap: 21, minStay: 7, maxStay: '1Y', changes: 'FEE 75', refund: 'NON-REFUNDABLE', endorsement: 'ECONOMY DISCOUNT' },
          'M': { ap: 30, minStay: 7, maxStay: '1Y', changes: 'FEE 100', refund: 'NON-REFUNDABLE', endorsement: 'ECONOMY DEEP DISCOUNT' },
          'H': { ap: 45, minStay: 7, maxStay: '6M', changes: 'FEE 125', refund: 'NON-REFUNDABLE', endorsement: 'ECONOMY SUPER DISCOUNT' },
          'Q': { ap: 60, minStay: 7, maxStay: '3M', changes: 'FEE 150', refund: 'NON-REFUNDABLE', endorsement: 'ECONOMY ADV PURCHASE 60' },
          'K': { ap: 90, minStay: 7, maxStay: '2M', changes: 'FEE 175', refund: 'NON-REFUNDABLE', endorsement: 'ECONOMY ADV PURCHASE 90' },
          'L': { ap: 90, minStay: 14, maxStay: '1M', changes: 'FEE 200', refund: 'NON-REFUNDABLE', endorsement: 'ECONOMY SUPER ADV PURCHASE' },
          'V': { ap: 120, minStay: 14, maxStay: '2W', changes: 'NOT PERMITTED', refund: 'NON-REFUNDABLE', endorsement: 'ECONOMY RESTRICTED' },
          'T': { ap: 180, minStay: 21, maxStay: '1W', changes: 'NOT PERMITTED', refund: 'NON-REFUNDABLE', endorsement: 'ECONOMY ULTRA RESTRICTED' }
        };

        const rule = rules[baseClass] || rules['Y'];
        return {
          category: rule.endorsement,
          advancePurchase: `${rule.ap} DAYS${isOneWay ? ' (OW)' : ''}`,
          minimumStay: rule.minStay > 0 ? `${rule.minStay} DAYS` : 'NONE',
          maximumStay: rule.maxStay,
          changes: rule.changes,
          refund: rule.refund,
          endorsements: rule.endorsement
        };
      }
    }

    class CommandProcessor {
      constructor(state, fareEngine, terminal) {
        this.state = state;
        this.fareEngine = fareEngine;
        this.terminal = terminal;
      }

      parseCommand(input) {
        const trimmed = input.trim();
        if (!trimmed) return null;

        const upper = trimmed.toUpperCase();
        const parts = upper.split('/');
        const cmd = parts[0];
        const args = parts.slice(1);

        return { cmd, args, raw: trimmed, upper };
      }

      process(input) {
        const parsed = this.parseCommand(input);
        if (!parsed) return '';

        const { cmd, args, upper } = parsed;

        // Session commands
        if (cmd === 'SI') return this.handleSignIn(args);
        if (cmd === 'SO') return this.handleSignOut(args);
        if (cmd === 'LT') return this.handleLockTerminal();
        if (cmd === 'UT') return this.handleUnlockTerminal(args);
        if (cmd === '*A') return this.handleAgentInfo(args);
        if (cmd === '*S') return this.handleSignedInAgents(args);
        if (cmd === 'HELP') return this.handleHelp(args);
        if (cmd === 'CL') return this.handleClear();

        // Require sign-in for operational commands
        if (!this.state.session.signedIn) {
          return 'ERROR: NOT SIGNED IN\nUSE SI/AGENTID/PASSWORD TO SIGN IN';
        }

        // System info
        if (cmd === '*V') return this.handleVersion();
        if (cmd === '*T') return this.handleTime();
        if (cmd === '*C') return this.handleCurrency(args);
        if (cmd === '*G') return this.handleGMT();
        if (cmd === '*H') return this.handleHistory(args);

        // Codes
        if (cmd === 'DN') return this.handleDecode(args);
        if (cmd === 'EN' || cmd === 'EM') return this.handleEncode(args);

        // Availability
        if (cmd === 'AV') return this.handleAvailability(args);
        if (cmd === 'TI') return this.handleTimetable(args);
        if (cmd === 'FD') return this.handleFlightDetails(args);
        if (cmd === 'MC') return this.handleMinConnect(args);
        if (cmd === 'MD') return this.handleMoveDown();
        if (cmd === 'MU') return this.handleMoveUp();
        if (cmd === 'MT') return this.handleMoveTop();
        if (cmd === 'MB') return this.handleMoveBottom();

        // Fares
        if (cmd === 'FQ') return this.handleFareQuote(args);
        if (cmd === 'FR') return this.handleFareRules(args);
        if (cmd === 'FC') return this.handleFareCalc(args);
        if (cmd === 'FP') return this.handlePricePNR(args);

        // PNR
        if (cmd === 'NM') return this.handleName(args);
        if (cmd === 'AP') return this.handlePhone(args);
        if (cmd === 'TK') return this.handleTicketing(args);
        if (cmd === 'RF') return this.handleReceivedFrom(args);
        if (cmd === 'SS') return this.handleSell(args);
        if (cmd === 'ET') return this.handleEndTransaction(args);
        if (cmd === 'ETR') return this.handleEndTransactionRetrieve();
        if (cmd === 'ER') return this.handleEndTransactionRedisplay();
        if (cmd === '*R') return this.handleRetrievePNR(args);
        if (cmd === 'XE') return this.handleCancel(args);
        if (cmd === 'RM') return this.handleRemark(args);
        if (cmd === 'RC') return this.handleConfidentialRemark(args);
        if (cmd === 'SR') return this.handleSSR(args);
        if (cmd === 'SM') return this.handleSeatMap(args);
        if (cmd === 'SP') return this.handleSplit(args);
        if (cmd === 'NG') return this.handleGroupPNR(args);
        if (cmd === 'NL') return this.handleNameList(args);
        if (cmd === 'RI') return this.handleSegmentRemark(args);
        if (cmd === 'SK') return this.handleSellConfirmed(args);
        if (cmd === 'SC') return this.handleSellWaitlist(args);

        // Ticketing
        if (cmd === 'TKT') return this.handleTicket(args);
        if (cmd === '*T') return this.handleDisplayTickets(args);
        if (cmd === 'TWD') return this.handleTicketDisplay(args);
        if (cmd === 'TVT') return this.handleVoid(args);
        if (cmd === 'TRF') return this.handleRefund(args);
        if (cmd === 'TRD') return this.handleRefundDisplay(args);
        if (cmd === 'TXE') return this.handleExchange(args);

        // Queue
        if (cmd === 'QT') return this.handleQueueCount(args);
        if (cmd === 'QN') return this.handleQueueNext(args);
        if (cmd === 'QE') return this.handleQueuePlace(args);
        if (cmd === 'QR') return this.handleQueueRemove(args);
        if (cmd === 'QL') return this.handleQueueList(args);

        // Hotel
        if (cmd === 'HA') return this.handleHotelAvail(args);
        if (cmd === 'HD') return this.handleHotelDetails(args);
        if (cmd === 'HP') return this.handleHotelProperty(args);
        if (cmd === 'HS') return this.handleHotelSell(args);
        if (cmd === 'XH') return this.handleHotelCancel(args);

        // Car
        if (cmd === 'CA') return this.handleCarAvail(args);
        if (cmd === 'CD') return this.handleCarDetails(args);
        if (cmd === 'CP') return this.handleCarProperty(args);
        if (cmd === 'CS') return this.handleCarSell(args);
        if (cmd === 'XC') return this.handleCarCancel(args);

        // Misc
        if (cmd === 'TZ') return this.handleTimezone(args);
        if (cmd === 'BA') return this.handleBaggage(args);
        if (cmd === 'VI') return this.handleVisa(args);
        if (cmd === 'WE') return this.handleWeather(args);

        return `COMMAND NOT RECOGNIZED: ${upper}\nTYPE HELP FOR AVAILABLE COMMANDS`;
      }

      // Session handlers
      handleSignIn(args) {
        if (args.length < 2) return 'INVALID FORMAT: SI/AGENTID/PASSWORD[/PCC][/DUTY]';
        const [agentId, password, pcc, duty] = args;
        if (agentId && password) {
          this.state.session.signedIn = true;
          this.state.session.agentId = agentId;
          this.state.session.pcc = pcc || 'DEMO123';
          this.state.session.duty = duty || 'AGT';
          this.state.session.signInTime = new Date();
          return `SIGN-IN SUCCESSFUL\nAGENT: ${agentId}\nPCC: ${this.state.session.pcc}\nDUTY: ${this.state.session.duty}\nTIME: ${this.state.session.signInTime.toLocaleTimeString('en-GB', { hour12: false, hour: '2-digit', minute: '2-digit' })} GMT`;
        }
        return 'INVALID CREDENTIALS';
      }

      handleSignOut(args) {
        const agentId = this.state.session.agentId;
        this.state.session.signedIn = false;
        this.state.session.agentId = null;
        this.state.session.signInTime = null;
        this.state.pnr = { ...this.state.pnr, recordLocator: null, elements: { phone: null, names: [], itinerary: [], ticketing: { tlDate: null, tlTime: null, status: 'NO' }, receivedFrom: null, remarks: [], ssrs: [], pricing: null, tickets: [] }, isSaved: false, isModified: false, history: [] };
        return `SIGN OUT COMPLETE\nAGENT ${agentId} SIGNED OUT`;
      }

      handleLockTerminal() {
        return 'TERMINAL LOCKED\nENTER PASSWORD TO UNLOCK';
      }

      handleUnlockTerminal(args) {
        return 'TERMINAL UNLOCKED';
      }

      handleAgentInfo(args) {
        if (args[0]) {
          return `AGENT: ${args[0]}\nPCC: ${this.state.session.pcc}\nDUTY: ${this.state.session.duty}\nSTATUS: SIGNED IN`;
        }
        return `AGENT: ${this.state.session.agentId}\nPCC: ${this.state.session.pcc}\nDUTY: ${this.state.session.duty}\nSIGN-IN: ${this.state.session.signInTime?.toLocaleString() || 'N/A'}`;
      }

      handleSignedInAgents(args) {
        return `SIGNED IN AGENTS ${args[0] ? `IN PCC ${args[0]}` : ''}:\n${this.state.session.agentId} (${this.state.session.duty}) - ${this.state.session.pcc}`;
      }

      handleHelp(args) {
        if (args[0]) {
          const topics = {
            'AVAILABILITY': 'AV/DEP-ARR/DATE[/A-AL][/T-TIME][/C-CLASS]\nTI/DEP-ARR/DATE\nFD/LINE\nMD/MU/MT/MB',
            'FARES': 'FQ/DEP-ARR[/DATE][/A-AL][/C-CLASS]\nFD[/LINE]\nFR/LINE or FR/FAREBASIS\nFC/ITINERARY\nFP[/PX][/ADT|CHD|INF]',
            'PNR': 'NM/NAME[/CHD|INF/DOB]\nAP/PHONE\nTK/TL-DATE/TIME or TK/OK|NO\nRF/NAME\nSS/LINE/CLASS\nET|ETR|ER\n*R[/ITIN|FARE|RMK|SSR|TKT]\nXE/LINE\nRM/TEXT\nRC/TEXT\nSR/CODE-TEXT/PAX\nSM/SEG[/PAX]\nSP/PAX|SEG',
            'TICKETING': 'TKT/ET[/PX][/F-FARE][/C-CUR][/FOP-CASH|CC|CHK]\nTVT/TKT[/PX]\nTRF/TKT[/FULL|PART]\nTXE/TKT[/NEWITIN]',
            'QUEUE': 'QT[/Q]\nQN/Q[/C]\nQE/Q[/C]\nQR[/Q]\nQL',
            'HOTEL': 'HA/CITY/DATE/NIGHTS[/HOTEL]\nHD/LINE\nHP/LINE\nHS/LINE/ROOMTYPE/RATE\nXH/LINE',
            'CAR': 'CA/LOC/DT-TM/DT-TM[/VENDOR]\nCD/LINE\nCP/LINE\nCS/LINE/CARTYPE/RATE\nXC/LINE',
            'CODES': 'DN/CODE\nEN/NAME',
            'SYSTEM': '*V\n*T\n*C[/CUR1/CUR2]\n*G\nCL',
            'SECURITY': 'SI/ID/PASS[/PCC][/DUTY]\nSO[/ID]\nLT\nUT\n*A[/ID]\n*S[/PCC]'
          };
          return topics[args[0]] ? `HELP ${args[0]}:\n${topics[args[0]]}` : `NO HELP FOR: ${args[0]}`;
        }
        return `AVAILABLE COMMAND CATEGORIES:
AVAILABILITY  - Flight availability (AV, TI, FD, MC, MD, MU, MT, MB)
FARES         - Fare display & pricing (FQ, FD, FR, FP, FC)
PNR           - PNR management (NM, AP, TK, RF, SS, ET, *R, XE, RM, RC, SR, SM, SP, NG, NL, RI, SK, SC)
TICKETING     - E-ticket issuance (TKT, TVT, TRF, TRD, TXE, *T, TWD)
QUEUE         - Queue management (QT, QN, QE, QR, QL)
HOTEL         - Hotel booking (HA, HD, HP, HS, XH)
CAR           - Car rental (CA, CD, CP, CS, XC)
CODES         - Encode/decode (DN, EN, EM)
SECURITY      - Sign in/out (SI, SO, LT, UT, *A, *S)
SYSTEM        - Info commands (*V, *T, *C, *G, CL, *H)
MISC          - TZ, BA, VI, WE

TYPE HELP [TOPIC] FOR DETAILED HELP`;
      }

      handleClear() {
        return '__CLEAR__';
      }

      handleVersion() {
        return 'GALILEO GDS TRAINING SIMULATOR v2.0\nBUILD: 2026.12\nCORE: TRAVELPORT GALILEO EMULATION';
      }

      handleTime() {
        const now = new Date();
        return `SYSTEM TIME: ${now.toLocaleTimeString('en-GB', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })} GMT\nSYSTEM DATE: ${now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase()}`;
      }

      handleCurrency(args) {
        if (args.length === 2) {
          const rates = { 'USD/EUR': 0.92, 'EUR/USD': 1.09, 'GBP/USD': 1.27, 'USD/GBP': 0.79, 'EUR/GBP': 0.85, 'GBP/EUR': 1.18 };
          const key = `${args[0]}/${args[1]}`;
          const rate = rates[key] || (1 / (rates[`${args[1]}/${args[0]}`] || 1));
          return `1 ${args[0]} = ${rate.toFixed(4)} ${args[1]}`;
        }
        return `CURRENCY EXCHANGE RATES (BASE: USD):
EUR  0.9200
GBP  0.7900
AED  3.6725
SGD  1.3400
HKD  7.7800
JPY  150.25
AUD  1.5200
CAD  1.3600
CHF  0.8800
CNY  7.2400`;
      }

      handleGMT() {
        return 'GMT OFFSET: +0000\nLOCAL TIME: GMT';
      }

      handleHistory(args) {
        if (args[0] && !isNaN(args[0])) {
          const idx = parseInt(args[0]) - 1;
          const entry = this.state.pnr.history[idx];
          return entry ? `${entry.time}  ${entry.action}` : 'NO HISTORY ENTRY';
        }
        if (this.state.pnr.history.length === 0) return 'PNR HISTORY: EMPTY';
        return 'PNR HISTORY:\n' + this.state.pnr.history.map((e, i) => `${i+1}. ${e.time}  ${e.action}`).join('\n');
      }

      // Codes
      handleDecode(args) {
        if (!args[0]) return 'INVALID FORMAT: DN/CODE';
        const code = args[0];
        const airlines = { 'AA': 'AMERICAN AIRLINES', 'BA': 'BRITISH AIRWAYS', 'AF': 'AIR FRANCE', 'CA': 'AIR CHINA', 'AY': 'FINNAIR', 'CZ': 'CHINA SOUTHERN', 'DL': 'DELTA AIR LINES', 'EK': 'EMIRATES', 'EY': 'ETIHAD AIRWAYS', 'GA': 'GARUDA INDONESIA', 'IB': 'IBERIA', 'JL': 'JAPAN AIRLINES', 'KE': 'KOREAN AIR', 'KL': 'KLM ROYAL DUTCH', 'LH': 'LUFTHANSA', 'MH': 'MALAYSIA AIRLINES', 'NH': 'ANA', 'QF': 'QANTAS', 'QR': 'QATAR AIRWAYS', 'SQ': 'SINGAPORE AIRLINES', 'TG': 'THAI AIRWAYS', 'TK': 'TURKISH AIRLINES', 'UA': 'UNITED AIRLINES', 'VS': 'VIRGIN ATLANTIC' };
        const cities = { 'LON': 'LONDON (ALL AIRPORTS)\nLHR - HEATHROW\nLGW - GATWICK\nSTN - STANSTED\nLTN - LUTON\nLCY - CITY', 'NYC': 'NEW YORK (ALL AIRPORTS)\nJFK - JOHN F KENNEDY\nEWR - NEWARK\nLGA - LA GUARDIA', 'PAR': 'PARIS (ALL AIRPORTS)\nCDG - CHARLES DE GAULLE\nORY - ORLY', 'TYO': 'TOKYO (ALL AIRPORTS)\nHND - HANEDA\nNRT - NARITA', 'DXB': 'DUBAI\nDXB - DUBAI INTL', 'SIN': 'SINGAPORE\nSIN - CHANGI', 'HKG': 'HONG KONG\nHKG - HONG KONG INTL', 'SYD': 'SYDNEY\nSYD - KINGSFORD SMITH' };
        const equip = { '77W': 'BOEING 777-300ER', '772': 'BOEING 777-200', '789': 'BOEING 787-9', '788': 'BOEING 787-8', '359': 'AIRBUS A350-900', '35K': 'AIRBUS A350-1000', '388': 'AIRBUS A380-800', '339': 'AIRBUS A330-900', '333': 'AIRBUS A330-300', '321': 'AIRBUS A321', '320': 'AIRBUS A320', '738': 'BOEING 737-800', '73H': 'BOEING 737 MAX 8', '7M8': 'BOEING 737 MAX 8' };

        if (airlines[code]) return `DECODE: ${code} = ${airlines[code]}`;
        if (cities[code]) return `DECODE: ${code} = ${cities[code]}`;
        if (equip[code]) return `DECODE: ${code} = ${equip[code]}`;
        return `DECODE: ${code} = UNKNOWN CODE`;
      }

      handleEncode(args) {
        if (!args[0]) return 'INVALID FORMAT: EN/NAME';
        const name = args.join('/').toUpperCase();
        const airlines = { 'AMERICAN': 'AA', 'BRITISH AIRWAYS': 'BA', 'AIR FRANCE': 'AF', 'AIR CHINA': 'CA', 'FINNAIR': 'AY', 'CHINA SOUTHERN': 'CZ', 'DELTA': 'DL', 'EMIRATES': 'EK', 'ETIHAD': 'EY', 'GARUDA': 'GA', 'IBERIA': 'IB', 'JAPAN AIRLINES': 'JL', 'KOREAN AIR': 'KE', 'KLM': 'KL', 'LUFTHANSA': 'LH', 'MALAYSIA': 'MH', 'ANA': 'NH', 'QANTAS': 'QF', 'QATAR': 'QR', 'SINGAPORE': 'SQ', 'THAI': 'TG', 'TURKISH': 'TK', 'UNITED': 'UA', 'VIRGIN ATLANTIC': 'VS' };
        const cities = { 'LONDON': 'LON', 'HEATHROW': 'LHR', 'GATWICK': 'LGW', 'NEW YORK': 'NYC', 'JFK': 'JFK', 'NEWARK': 'EWR', 'PARIS': 'PAR', 'TOKYO': 'TYO', 'HANEDA': 'HND', 'NARITA': 'NRT', 'DUBAI': 'DXB', 'SINGAPORE': 'SIN', 'HONG KONG': 'HKG', 'SYDNEY': 'SYD' };

        if (airlines[name]) return `ENCODE: ${args.join(' ')} = ${airlines[name]}`;
        if (cities[name]) return `ENCODE: ${args.join(' ')} = ${cities[name]}`;
        return `ENCODE: ${args.join(' ')} = UNKNOWN`;
      }

      // Availability
      handleAvailability(args) {
        if (args.length < 2) return 'INVALID FORMAT: AV/DEP-ARR/DATE[/OPTIONS]';

        const route = args[0];
        const date = args[1];
        const [origin, destination] = route.split('-');

        if (!origin || !destination) return 'INVALID ROUTE FORMAT: USE DEP-ARR (e.g., LON-NYC)';

        // Parse options
        let airlinePref = null, timePref = null, cabinClass = null, directOnly = false, flightNum = null, excludeAirline = null, viaPoint = null, maxConn = null, returnDate = null;

        for (let i = 2; i < args.length; i++) {
          const opt = args[i];
          if (opt.startsWith('A-')) airlinePref = opt.substring(2);
          else if (opt.startsWith('T-')) timePref = opt.substring(2);
          else if (opt.startsWith('C-')) cabinClass = opt.substring(2);
          else if (opt === 'D') directOnly = true;
          else if (opt.startsWith('F-')) flightNum = opt.substring(2);
          else if (opt.startsWith('X-')) excludeAirline = opt.substring(2);
          else if (opt.startsWith('V-')) viaPoint = opt.substring(2);
          else if (opt.startsWith('M-')) maxConn = parseInt(opt.substring(2));
          else if (opt.startsWith('RET-')) returnDate = opt.substring(4);
        }

        // Generate mock flights
        const flights = this.generateFlights(origin, destination, date, airlinePref, timePref, cabinClass, directOnly, flightNum, excludeAirline, viaPoint);

        this.state.availability = {
          lastSearch: new Date(),
          results: flights,
          origin, destination, date,
          airlinePref, timePref, cabinClass,
          isReturn: !!returnDate,
          returnDate
        };

        let output = `FLIGHTS  ${date.toUpperCase()}  ${origin}  ${destination}  *AVAILABILITY*`;
        if (airlinePref) output += `  A-${airlinePref}`;
        if (cabinClass) output += `  C-${cabinClass}`;
        if (timePref) output += `  T-${timePref}`;
        if (directOnly) output += `  DIRECT ONLY`;

        flights.forEach((f, i) => {
          const avail = this.getAvailabilityDisplay(f, cabinClass);
          output += `\n${i+1}  ${f.flight}  ${f.dep}  ${f.arr}  ${f.depTime}  ${f.arrTime}  ${f.equip}  ${f.stops}  ${avail}`;
        });

        if (returnDate) {
          output += `\n\nRETURN FLIGHTS  ${returnDate.toUpperCase()}  ${destination}  ${origin}`;
          const returnFlights = this.generateFlights(destination, origin, returnDate, airlinePref, timePref, cabinClass, directOnly, flightNum, excludeAirline, viaPoint);
          returnFlights.forEach((f, i) => {
            const avail = this.getAvailabilityDisplay(f, cabinClass);
            output += `\n${i+1}  ${f.flight}  ${f.dep}  ${f.arr}  ${f.depTime}  ${f.arrTime}  ${f.equip}  ${f.stops}  ${avail}`;
          });
        }

        return output;
      }

      generateFlights(origin, destination, date, airlinePref, timePref, cabinClass, directOnly, flightNum, excludeAirline, viaPoint) {
        const airlines = {
          'LON-NYC': [ { code: 'BA', name: 'BRITISH AIRWAYS', flights: ['BA178', 'BA174', 'BA180', 'BA182'], equip: '77W' }, { code: 'AA', name: 'AMERICAN', flights: ['AA100', 'AA108', 'AA110'], equip: '772' }, { code: 'VS', name: 'VIRGIN ATLANTIC', flights: ['VS003', 'VS009', 'VS011'], equip: '359' }, { code: 'DL', name: 'DELTA', flights: ['DL001', 'DL005'], equip: '339' }, { code: 'UA', name: 'UNITED', flights: ['UA091', 'UA095'], equip: '789' } ],
          'LHR-JFK': [ { code: 'BA', name: 'BRITISH AIRWAYS', flights: ['BA178', 'BA174', 'BA180', 'BA182'], equip: '77W' }, { code: 'AA', name: 'AMERICAN', flights: ['AA100', 'AA108', 'AA110'], equip: '772' }, { code: 'VS', name: 'VIRGIN ATLANTIC', flights: ['VS003', 'VS009', 'VS011'], equip: '359' }, { code: 'DL', name: 'DELTA', flights: ['DL001', 'DL005'], equip: '339' }, { code: 'UA', name: 'UNITED', flights: ['UA091', 'UA095'], equip: '789' } ],
          'LHR-DXB': [ { code: 'EK', name: 'EMIRATES', flights: ['EK003', 'EK005', 'EK007', 'EK009'], equip: '388' }, { code: 'BA', name: 'BRITISH AIRWAYS', flights: ['BA105', 'BA109'], equip: '77W' }, { code: 'VS', name: 'VIRGIN ATLANTIC', flights: ['VS401'], equip: '359' } ],
          'DXB-SIN': [ { code: 'EK', name: 'EMIRATES', flights: ['EK346', 'EK348', 'EK350'], equip: '388' }, { code: 'SQ', name: 'SINGAPORE AIRLINES', flights: ['SQ478', 'SQ480'], equip: '359' }, { code: 'QF', name: 'QANTAS', flights: ['QF001'], equip: '388' } ],
          'SIN-LHR': [ { code: 'SQ', name: 'SINGAPORE AIRLINES', flights: ['SQ321', 'SQ323'], equip: '359' }, { code: 'BA', name: 'BRITISH AIRWAYS', flights: ['BA015'], equip: '77W' }, { code: 'QF', name: 'QANTAS', flights: ['QF002'], equip: '388' } ],
          'LON-LAX': [ { code: 'BA', name: 'BRITISH AIRWAYS', flights: ['BA269', 'BA279'], equip: '77W' }, { code: 'VS', name: 'VIRGIN ATLANTIC', flights: ['VS007', 'VS019'], equip: '359' }, { code: 'AA', name: 'AMERICAN', flights: ['AA137'], equip: '772' } ],
          'LHR-CDG': [ { code: 'BA', name: 'BRITISH AIRWAYS', flights: ['BA302', 'BA304', 'BA306', 'BA308'], equip: '321' }, { code: 'AF', name: 'AIR FRANCE', flights: ['AF1080', 'AF1180', 'AF1280'], equip: '320' } ],
          'LHR-FRA': [ { code: 'BA', name: 'BRITISH AIRWAYS', flights: ['BA902', 'BA904', 'BA906'], equip: '321' }, { code: 'LH', name: 'LUFTHANSA', flights: ['LH902', 'LH904', 'LH906'], equip: '320' } ],
          'LHR-AMS': [ { code: 'BA', name: 'BRITISH AIRWAYS', flights: ['BA430', 'BA432', 'BA434'], equip: '321' }, { code: 'KL', name: 'KLM', flights: ['KL1003', 'KL1005', 'KL1007'], equip: '73H' } ],
          'LHR-MAD': [ { code: 'BA', name: 'BRITISH AIRWAYS', flights: ['BA460', 'BA462', 'BA464'], equip: '321' }, { code: 'IB', name: 'IBERIA', flights: ['IB3165', 'IB3167'], equip: '320' } ],
        };

        const routeKey = `${origin}-${destination}`;
        const routeAirlines = airlines[routeKey] || airlines[`${destination}-${origin}`] || airlines['LON-NYC'];

        let flights = [];
        routeAirlines.forEach(al => {
          if (airlinePref && !airlinePref.split(',').includes(al.code)) return;
          if (excludeAirline && excludeAirline.split(',').includes(al.code)) return;

          al.flights.forEach((fn, idx) => {
            if (flightNum && fn !== flightNum) return;

            const depHour = 6 + idx * 2 + Math.floor(Math.random() * 2);
            const depMin = Math.random() > 0.5 ? 0 : 30;
            const depTime = `${depHour.toString().padStart(2,'0')}${depMin.toString().padStart(2,'0')}`;
            const arrHour = depHour + 7 + Math.floor(Math.random() * 3);
            const arrMin = (depMin + 30) % 60;
            const arrTime = `${arrHour.toString().padStart(2,'0')}${arrMin.toString().padStart(2,'0')}`;

            // Check time preference
            if (timePref) {
              const [start, end] = timePref.split('-').map(t => parseInt(t));
              const prefStart = start || 0;
              const prefEnd = end || 2400;
              const depTimeNum = parseInt(depTime);
              if (depTimeNum < prefStart || depTimeNum > prefEnd) return;
            }

            flights.push({
              flight: fn,
              airline: al.code,
              dep: origin,
              arr: destination,
              depTime,
              arrTime,
              equip: al.equip,
              stops: directOnly ? 0 : (viaPoint ? 1 : (Math.random() > 0.8 ? 1 : 0)),
              via: viaPoint || null
            });
          });
        });

        // Sort by departure time
        flights.sort((a, b) => a.depTime.localeCompare(b.depTime));
        return flights.slice(0, 12);
      }

      getAvailabilityDisplay(flight, cabinClass) {
        const classes = cabinClass ? [cabinClass] : ['F', 'C', 'W', 'Y'];
        let display = '';
        classes.forEach(c => {
          const count = Math.floor(Math.random() * 9) + 1;
          display += `${c}${count} `;
        });
        return display.trim();
      }

      handleTimetable(args) {
        if (args.length < 2) return 'INVALID FORMAT: TI/DEP-ARR/DATE[/A-AL]';
        const route = args[0];
        const date = args[1];
        const [origin, destination] = route.split('-');
        let airlinePref = null;
        if (args[2] && args[2].startsWith('A-')) airlinePref = args[2].substring(2);

        return `TIMETABLE  ${date.toUpperCase()}  ${origin}  ${destination}${airlinePref ? `  A-${airlinePref}` : ''}
FLT  DEP  ARR  EQP  DAYS  ST  MEAL
BA178 1030 1330 77W  DAILY  0  M
BA174 1700 2000 77W  DAILY  0  M
AA100 1100 1400 772  DAILY  0  M
VS003 1230 1530 359  DAILY  0  M
DL001 1400 1700 339  DAILY  0  M
UA091 1530 1830 789  DAILY  0  M`;
      }

      handleFlightDetails(args) {
        if (!args[0]) return 'INVALID FORMAT: FD/FLIGHT/DATE';
        const [flight, date] = args;
        return `FLIGHT DETAILS  ${flight}  ${date || '15DEC'}
EQUIPMENT: BOEING 777-300ER (77W)
DEPARTURE: ${flight.substring(0,2) === 'BA' ? 'LHR' : 'JFK'}  ${flight === 'BA178' ? '1030' : '1700'}
ARRIVAL:   ${flight.substring(0,2) === 'BA' ? 'JFK' : 'LHR'}  ${flight === 'BA178' ? '1330' : '2000'}
FLYING TIME: 7HR 30MIN
MEALS: BREAKFAST / LUNCH
DAYS OF OPERATION: DAILY
CHECK-IN: TERMINAL 5 (LHR) / TERMINAL 8 (JFK)
BAGGAGE: 2PC 32KG (C) / 2PC 23KG (Y)`;
      }

      handleMinConnect(args) {
        if (args.length < 2) return 'INVALID FORMAT: MC/ARR-DEP/APT';
        return `MINIMUM CONNECT TIME: 90 MINUTES\nAIRPORT: ${args[1]}\nARRIVING: ${args[0].split('-')[0]}\nDEPARTING: ${args[0].split('-')[1]}\nNOTE: MCT MAY VARY BY CARRIER AND TERMINAL`;
      }

      handleMoveDown() { return 'MOVED DOWN'; }
      handleMoveUp() { return 'MOVED UP'; }
      handleMoveTop() { return 'MOVED TO TOP'; }
      handleMoveBottom() { return 'MOVED TO BOTTOM'; }

      // Fares
      handleFareQuote(args) {
        if (args.length < 1) return 'INVALID FORMAT: FQ/DEP-ARR[/DATE][/A-AL][/C-CLASS]';

        const route = args[0];
        const [origin, destination] = route.split('-');
        if (!origin || !destination) return 'INVALID ROUTE FORMAT';

        let date = args[1], airlinePref = null, cabinClass = null, currency = 'GBP';
        for (let i = 1; i < args.length; i++) {
          if (args[i].startsWith('A-')) airlinePref = args[i].substring(2);
          else if (args[i].startsWith('C-')) cabinClass = args[i].substring(2);
          else if (args[i].startsWith('C-') && args[i].length > 2 && /^[A-Z]{3}$/.test(args[i].substring(2))) currency = args[i].substring(2);
          else if (!date && /^\d{1,2}[A-Z]{3}$/i.test(args[i])) date = args[i];
        }

        const classes = cabinClass ? [cabinClass] : ['F', 'A', 'P', 'C', 'D', 'J', 'Z', 'W', 'E', 'G', 'Y', 'B', 'M', 'H', 'Q', 'K', 'L', 'V', 'T'];
        const curr = this.fareEngine.getCurrency(origin);

        this.state.fareQuote = { lastSearch: new Date(), results: [], origin, destination, date, airlinePref, cabinClass, currency: curr };

        let output = `FARE QUOTE  ${origin}  ${destination}${date ? `  ${date.toUpperCase()}` : ''}${airlinePref ? `  A-${airlinePref}` : ''}`;
        output += `\nFARE BASIS  OW/RT  CURRENCY  AMOUNT  RULES`;

        classes.forEach(c => {
          const fare = this.fareEngine.calculateFare(origin, destination, c, 'ADT', true, date);
          const rules = this.fareEngine.getFareRules(fare.fareBasis);
          output += `\n${fare.fareBasis}  RT  ${curr}  ${fare.total.toFixed(2)}  ${rules.advancePurchase}/${rules.minimumStay}/${rules.maximumStay}`;
          this.state.fareQuote.results.push({ ...fare, class: c });
        });

        return output;
      }

      handleFareRules(args) {
        if (!args[0]) return 'INVALID FORMAT: FR/LINE or FR/FAREBASIS';

        // If numeric, it's a line from fare display
        if (!isNaN(args[0])) {
          const idx = parseInt(args[0]) - 1;
          if (this.state.fareQuote.results[idx]) {
            const fare = this.state.fareQuote.results[idx];
            return this.formatFareRules(fare.fareBasis, fare);
          }
          return 'INVALID LINE NUMBER';
        }

        // Otherwise treat as fare basis code
        return this.formatFareRules(args[0]);
      }

      formatFareRules(fareBasis, fare = null) {
        const rules = this.fareEngine.getFareRules(fareBasis);
        let output = `FARE RULES FOR ${fareBasis}`;
        if (fare) output += `\nORIGIN: ${fare.routeKey.split('-')[0]}  DEST: ${fare.routeKey.split('-')[1]}  CURRENCY: ${fare.currency}`;
        output += `\nCATEGORY: ${rules.category}`;
        output += `\nADVANCE PURCHASE: ${rules.advancePurchase}`;
        output += `\nMINIMUM STAY: ${rules.minimumStay}`;
        output += `\nMAXIMUM STAY: ${rules.maximumStay}`;
        output += `\nCHANGES: ${rules.changes}`;
        output += `\nREFUND: ${rules.refund}`;
        output += `\nENDORSEMENTS: ${rules.endorsements}`;
        return output;
      }

      handleFareCalc(args) {
        if (!args[0]) return 'INVALID FORMAT: FC/ITINERARY[/DATE]';
        return `FARE CALCULATION FOR ${args[0]}${args[1] ? ` ${args[1].toUpperCase()}` : ''}
ITINERARY PRICING COMPLETE
TOTAL FARE: ${this.state.fareEngine.getCurrency(args[0].split('-')[0])} 1250.00
TAXES: ${this.state.fareEngine.getCurrency(args[0].split('-')[0])} 187.50
GRAND TOTAL: ${this.state.fareEngine.getCurrency(args[0].split('-')[0])} 1437.50`;
      }

      handlePricePNR(args) {
        if (!this.state.pnr.elements.names.length) return 'PNR EMPTY - ADD NAMES FIRST';
        if (!this.state.pnr.elements.itinerary.length) return 'NO ITINERARY TO PRICE';

        let paxFilter = null, paxType = 'ADT';
        if (args[0]) {
          if (args[0].startsWith('P')) paxFilter = parseInt(args[0].substring(1));
          else if (['ADT', 'CHD', 'INF', 'YTH', 'STU'].includes(args[0])) paxType = args[0];
        }
        if (args[1] && ['ADT', 'CHD', 'INF', 'YTH', 'STU'].includes(args[1])) paxType = args[1];

        const namesToPrice = paxFilter
          ? [this.state.pnr.elements.names[paxFilter - 1]].filter(Boolean)
          : this.state.pnr.elements.names;

        if (!namesToPrice.length) return 'NO PASSENGERS TO PRICE';

        let output = 'PNR PRICED SUCCESSFULLY';
        let total = 0;

        namesToPrice.forEach((name, i) => {
          const paxNum = this.state.pnr.elements.names.indexOf(name) + 1;
          const firstSeg = this.state.pnr.elements.itinerary[0];
          if (firstSeg) {
            const fare = this.fareEngine.calculateFare(firstSeg.origin, firstSeg.destination, firstSeg.cabin || 'Y', paxType, true);
            this.state.pnr.elements.pricing = this.state.pnr.elements.pricing || {};
            this.state.pnr.elements.pricing[paxNum] = fare;
            output += `\n${paxNum}.${name}  ${paxType}  ${fare.currency}  ${fare.total.toFixed(2)}`;
            total += fare.total;
          }
        });

        output += `\nTOTAL: ${this.state.pnr.elements.pricing ? Object.values(this.state.pnr.elements.pricing)[0]?.currency || 'GBP' : 'GBP'}  ${total.toFixed(2)}`;
        this.state.addHistory('PNR PRICED');
        return output;
      }

      // PNR
      handleName(args) {
        if (!args[0]) return 'INVALID FORMAT: NM/NAME[/CHD|INF/DOB]';

        const nameParts = args.join('/').split('/');
        let nameStr = nameParts[0];
        let paxType = 'ADT';
        let dob = null;

        if (nameParts[1]) {
          if (['CHD', 'INF', 'YTH', 'STU'].includes(nameParts[1])) {
            paxType = nameParts[1];
            if (nameParts[2]) dob = nameParts[2];
          }
        }

        // Check for element number prefix (1NAME)
        const elemMatch = nameStr.match(/^(\d+)(.+)$/);
        let elemNum = null;
        if (elemMatch) {
          elemNum = parseInt(elemMatch[1]);
          nameStr = elemMatch[2];
        }

        // Check for deletion (X/1)
        if (nameStr === 'X' && args[1]) {
          const delNum = parseInt(args[1]);
          if (delNum > 0 && delNum <= this.state.pnr.elements.names.length) {
            const removed = this.state.pnr.elements.names.splice(delNum - 1, 1);
            this.state.addHistory(`DELETED NAME ${delNum}: ${removed[0]}`);
            this.state.pnr.isModified = true;
            return `NAME ELEMENT ${delNum} DELETED`;
          }
          return 'INVALID NAME ELEMENT NUMBER';
        }

        // Check for name change (1NEW/OLD)
        if (elemNum && args[1] && args[1].includes('/')) {
          const [newName, oldName] = args[1].split('/');
          if (elemNum > 0 && elemNum <= this.state.pnr.elements.names.length) {
            const old = this.state.pnr.elements.names[elemNum - 1];
            this.state.pnr.elements.names[elemNum - 1] = newName;
            this.state.addHistory(`CHANGED NAME ${elemNum}: ${old} -> ${newName}`);
            this.state.pnr.isModified = true;
            return `NAME ELEMENT ${elemNum} CHANGED TO ${newName}`;
          }
          return 'INVALID NAME ELEMENT NUMBER';
        }

        const nameEntry = `${nameStr}${paxType !== 'ADT' ? `/${paxType}` : ''}${dob ? `/${dob}` : ''}`;

        if (elemNum && elemNum <= this.state.pnr.elements.names.length) {
          this.state.pnr.elements.names[elemNum - 1] = nameEntry;
          this.state.addHistory(`UPDATED NAME ${elemNum}: ${nameEntry}`);
        } else {
          this.state.pnr.elements.names.push(nameEntry);
          this.state.addHistory(`ADDED NAME ${this.state.pnr.elements.names.length}: ${nameEntry}`);
        }
        this.state.pnr.isModified = true;

        return `NAME FIELD ADDED\n${this.state.pnr.elements.names.map((n, i) => `${i+1}.${n}`).join('\n')}`;
      }

      handlePhone(args) {
        if (!args[0]) return 'INVALID FORMAT: AP/PHONE[/ADDITIONAL]';
        this.state.pnr.elements.phone = args.join('/');
        this.state.addHistory(`PHONE ADDED: ${this.state.pnr.elements.phone}`);
        this.state.pnr.isModified = true;
        return `PHONE FIELD ADDED\nAP ${this.state.pnr.elements.phone}`;
      }

      handleTicketing(args) {
        if (!args[0]) return 'INVALID FORMAT: TK/TL-DATE/TIME or TK/OK or TK/NO';

        if (args[0] === 'OK') {
          this.state.pnr.elements.ticketing = { tlDate: null, tlTime: null, status: 'OK' };
          this.state.addHistory('TICKETING SET TO OK');
          this.state.pnr.isModified = true;
          return 'TICKETING OK';
        }
        if (args[0] === 'NO') {
          this.state.pnr.elements.ticketing = { tlDate: null, tlTime: null, status: 'NO' };
          this.state.addHistory('TICKETING SET TO NO');
          this.state.pnr.isModified = true;
          return 'TICKETING NO';
        }
        if (args[0].startsWith('TL-')) {
          const [date, time] = args[0].substring(3).split('/');
          this.state.pnr.elements.ticketing = { tlDate: date, tlTime: time || '1700', status: 'TL' };
          this.state.addHistory(`TICKETING TIME LIMIT: ${date} ${time || '1700'}`);
          this.state.pnr.isModified = true;
          return `TICKETING TIME LIMIT SET\nTL ${date} ${time || '1700'}`;
        }
        return 'INVALID TK FORMAT';
      }

      handleReceivedFrom(args) {
        if (!args[0]) return 'INVALID FORMAT: RF/NAME';
        this.state.pnr.elements.receivedFrom = args.join('/');
        this.state.addHistory(`RECEIVED FROM: ${this.state.pnr.elements.receivedFrom}`);
        this.state.pnr.isModified = true;
        return `RECEIVED FROM ADDED\nRF ${this.state.pnr.elements.receivedFrom}`;
      }

      handleSell(args) {
        if (args.length < 2) return 'INVALID FORMAT: SS/LINE/CLASS';

        const lines = args[0].split(',').map(l => parseInt(l.trim()));
        const cabinClass = args[1];

        if (!this.state.availability.results.length) return 'NO AVAILABILITY DISPLAY - RUN AV FIRST';

        let sold = [];
        lines.forEach(lineNum => {
          const flight = this.state.availability.results[lineNum - 1];
          if (flight) {
            const segment = {
              flight: flight.flight,
              airline: flight.airline,
              cabin: cabinClass,
              date: this.state.availability.date,
              origin: flight.dep,
              destination: flight.arr,
              depTime: flight.depTime,
              arrTime: flight.arrTime,
              status: 'HK',
              equip: flight.equip
            };
            this.state.pnr.elements.itinerary.push(segment);
            sold.push(`${segment.flight} ${cabinClass} ${segment.date} ${segment.origin}${segment.destination} HK1  ${segment.depTime} ${segment.arrTime}  *1A/E*`);
            this.state.addHistory(`SOLD SEGMENT: ${segment.flight} ${cabinClass}`);
          }
        });

        this.state.pnr.isModified = true;
        return `SEGMENT SOLD\n${sold.join('\n')}`;
      }

      handleEndTransaction(args) {
        if (!this.state.pnr.elements.names.length) return 'ERROR: NAME FIELD REQUIRED';
        if (!this.state.pnr.elements.phone) return 'ERROR: PHONE FIELD REQUIRED';
        if (!this.state.pnr.elements.itinerary.length) return 'ERROR: ITINERARY REQUIRED';
        if (!this.state.pnr.elements.receivedFrom) return 'ERROR: RECEIVED FROM REQUIRED';
        if (this.state.pnr.elements.ticketing.status === 'NO') return 'ERROR: TICKETING FIELD REQUIRED (TK/OK OR TL)';

        const recLoc = this.state.generateRecordLocator();
        this.state.pnr.recordLocator = recLoc;
        this.state.pnr.isSaved = true;
        this.state.pnr.isModified = false;
        this.state.addHistory(`PNR CREATED: ${recLoc}`);

        let output = `END TRANSACTION COMPLETE\nPNR SAVED - RECLOC: ${recLoc}`;
        if (args[0] === 'SEG') {
          this.state.addToQueue(0, 0, { recLoc, name: this.state.pnr.elements.names[0] });
          output += '\nPNR SENT TO QUEUE 0';
        }
        return output;
      }

      handleEndTransactionRetrieve() {
        const result = this.handleEndTransaction([]);
        if (result.startsWith('END TRANSACTION')) {
          return result + '\n' + this.handleRetrievePNR([]);
        }
        return result;
      }

      handleEndTransactionRedisplay() {
        const result = this.handleEndTransaction([]);
        if (result.startsWith('END TRANSACTION')) {
          return result + '\n' + this.formatPNRDisplay();
        }
        return result;
      }

      handleRetrievePNR(args) {
        if (!this.state.pnr.recordLocator && !this.state.pnr.elements.names.length) {
          return 'NO PNR TO RETRIEVE';
        }

        let display = args[0] ? this.getPNRSection(args[0]) : this.formatPNRDisplay();
        return `PNR RETRIEVED - RECLOC: ${this.state.pnr.recordLocator || 'NOT SAVED'}\n${display}`;
      }

      getPNRSection(section) {
        switch (section) {
          case 'ITIN':
            return this.state.pnr.elements.itinerary.map((s, i) => `${i+1} ${s.flight} ${s.cabin} ${s.date} ${s.origin}${s.destination} ${s.status}1  ${s.depTime} ${s.arrTime}`).join('\n') || 'NO ITINERARY';
          case 'FARE':
            return this.state.pnr.elements.pricing ? Object.entries(this.state.pnr.elements.pricing).map(([p, f]) => `${p}. ${f.currency} ${f.total.toFixed(2)}`).join('\n') : 'NO FARE INFO';
          case 'RMK':
            return this.state.pnr.elements.remarks.length ? this.state.pnr.elements.remarks.join('\n') : 'NO REMARKS';
          case 'SSR':
            return this.state.pnr.elements.ssrs.length ? this.state.pnr.elements.ssrs.map((s, i) => `${i+1} ${s}`).join('\n') : 'NO SSRs';
          case 'TKT':
            return this.state.pnr.elements.tickets.length ? this.state.pnr.elements.tickets.map(t => `${t.num} ${t.name} ${t.flight}`).join('\n') : 'NO TICKETS';
          default:
            return this.formatPNRDisplay();
        }
      }

      formatPNRDisplay() {
        let out = '';
        this.state.pnr.elements.names.forEach((n, i) => out += `\n${i+1}.${n}`);
        this.state.pnr.elements.itinerary.forEach((s, i) => out += `\n${i+1} ${s.flight} ${s.cabin} ${s.date} ${s.origin}${s.destination} ${s.status}1  ${s.depTime} ${s.arrTime}`);
        if (this.state.pnr.elements.phone) out += `\nAP ${this.state.pnr.elements.phone}`;
        out += `\nTK ${this.state.pnr.elements.ticketing.status === 'TL' ? `TL ${this.state.pnr.elements.ticketing.tlDate} ${this.state.pnr.elements.ticketing.tlTime}` : this.state.pnr.elements.ticketing.status}`;
        if (this.state.pnr.elements.receivedFrom) out += `\nRF ${this.state.pnr.elements.receivedFrom}`;
        this.state.pnr.elements.remarks.forEach(r => out += `\nRM ${r}`);
        this.state.pnr.elements.ssrs.forEach(s => out += `\nSR ${s}`);
        if (this.state.pnr.elements.pricing) {
          Object.entries(this.state.pnr.elements.pricing).forEach(([p, f]) => out += `\nFP ${f.currency} ${f.total.toFixed(2)}`);
        }
        this.state.pnr.elements.tickets.forEach(t => out += `\nTK ${t.num} ET`);
        return out.trim();
      }

      handleCancel(args) {
        if (!args[0]) return 'INVALID FORMAT: XE/LINE';
        const lines = args[0].split(',').map(l => parseInt(l.trim()));
        let cancelled = [];
        lines.forEach(line => {
          if (line > 0 && line <= this.state.pnr.elements.itinerary.length) {
            const seg = this.state.pnr.elements.itinerary[line - 1];
            cancelled.push(`${seg.flight} ${seg.date} ${seg.origin}${seg.destination}`);
            this.state.addHistory(`CANCELLED SEGMENT ${line}: ${seg.flight}`);
          }
        });
        this.state.pnr.elements.itinerary = this.state.pnr.elements.itinerary.filter((_, i) => !lines.includes(i + 1));
        this.state.pnr.isModified = true;
        return cancelled.length ? `SEGMENT(S) CANCELLED:\n${cancelled.join('\n')}` : 'INVALID LINE NUMBER';
      }

      handleRemark(args) {
        if (!args[0]) return 'INVALID FORMAT: RM/TEXT';
        const text = args.join('/');
        this.state.pnr.elements.remarks.push(text);
        this.state.addHistory(`REMARK ADDED: ${text}`);
        this.state.pnr.isModified = true;
        return `REMARK ADDED\nRM ${text}`;
      }

      handleConfidentialRemark(args) {
        if (!args[0]) return 'INVALID FORMAT: RC/TEXT';
        const text = args.join('/');
        this.state.pnr.elements.remarks.push(`(C) ${text}`);
        this.state.addHistory(`CONFIDENTIAL REMARK ADDED`);
        this.state.pnr.isModified = true;
        return `CONFIDENTIAL REMARK ADDED\nRC ${text}`;
      }

      handleSSR(args) {
        if (!args[0]) return 'INVALID FORMAT: SR/CODE-TEXT/PAX';
        const ssrText = args.join('/');
        const paxMatch = ssrText.match(/\/P(\d+)$/);
        const paxNum = paxMatch ? parseInt(paxMatch[1]) : null;
        const ssr = paxNum ? `${ssrText.substring(0, paxMatch.index)}/P${paxNum}` : ssrText;
        this.state.pnr.elements.ssrs.push(ssr);
        this.state.addHistory(`SSR ADDED: ${ssr}`);
        this.state.pnr.isModified = true;
        return `SSR ADDED\nSR ${ssr}`;
      }

      handleSeatMap(args) {
        if (!args[0]) return 'INVALID FORMAT: SM/SEG[/PAX]';
        const segNum = parseInt(args[0]);
        const paxNum = args[1] ? parseInt(args[1].replace('P','')) : null;

        if (segNum < 1 || segNum > this.state.pnr.elements.itinerary.length) return 'INVALID SEGMENT NUMBER';

        const seg = this.state.pnr.elements.itinerary[segNum - 1];
        return `SEAT MAP  ${seg.flight}  ${seg.date}  ${seg.origin}-${seg.destination}  ${seg.equip}
BUSINESS (48 seats):  1A 1K 2A 2K 3A 3K 4A 4K 5A 5K 6A 6K 7A 7K 8A 8K
PREMIUM ECO (40):   10A 10B 10C 10D 10E 10F 10G 10H 10J 10K
ECONOMY (220):      11A 11B 11C 11D 11E 11F 11G 11H 11J 11K
                    ... (AVAILABLE SEATS SHOWN AS NUMBERS)${paxNum ? `\nFOR PASSENGER ${paxNum}` : ''}`;
      }

      handleSplit(args) {
        if (!args[0]) return 'INVALID FORMAT: SP/PAX|SEG';
        if (args[0].startsWith('P')) return `PASSENGER ${args[0].substring(1)} SPLIT TO NEW PNR\nNEW RECLOC: ${this.state.generateRecordLocator()}`;
        if (args[0].startsWith('S') || !isNaN(args[0])) return `SEGMENT ${args[0]} SPLIT TO NEW PNR\nNEW RECLOC: ${this.state.generateRecordLocator()}`;
        return 'INVALID SPLIT FORMAT';
      }

      handleGroupPNR(args) {
        if (args.length < 2) return 'INVALID FORMAT: NG/GROUPNAME/NUM';
        return `GROUP PNR CREATED\nNAME: ${args[0]}\nSIZE: ${args[1]}\nRECLOC: ${this.state.generateRecordLocator()}`;
      }

      handleNameList(args) {
        if (!args[0]) return 'INVALID FORMAT: NL/NAME1,NAME2...';
        const names = args.join('/').split(',');
        let output = 'NAME LIST CREATED';
        names.forEach((n, i) => output += `\n${i+1}.${n.trim()}`);
        return output;
      }

      handleSegmentRemark(args) {
        if (args.length < 2) return 'INVALID FORMAT: RI/SEG/TEXT';
        return `SEGMENT REMARK ADDED TO SEGMENT ${args[0]}\nRI ${args.slice(1).join('/')}`;
      }

      handleSellConfirmed(args) {
        if (!args[0]) return 'INVALID FORMAT: SK/SEG';
        return `SEGMENT ${args[0]} CONFIRMED FROM WAITLIST`;
      }

      handleSellWaitlist(args) {
        if (!args[0]) return 'INVALID FORMAT: SC/SEG';
        return `SEGMENT ${args[0]} WAITLISTED`;
      }

      // Ticketing
      handleTicket(args) {
        if (!this.state.pnr.recordLocator) return 'NO PNR - RETRIEVE OR CREATE FIRST';
        if (!this.state.pnr.elements.pricing) return 'PNR NOT PRICED - RUN FP FIRST';
        if (this.state.pnr.elements.ticketing.status === 'NO') return 'TICKETING NOT OK - SET TK/OK FIRST';

        let paxFilter = null;
        let fareOverride = null, currOverride = null, tourCode = null, fop = 'CASH', ccNum = null;

        args.forEach(arg => {
          if (arg.startsWith('P')) paxFilter = parseInt(arg.substring(1));
          else if (arg.startsWith('F-')) fareOverride = arg.substring(2);
          else if (arg.startsWith('C-') && arg.length > 2) currOverride = arg.substring(2);
          else if (arg.startsWith('T-')) tourCode = arg.substring(2);
          else if (arg.startsWith('FOP-')) { fop = arg.substring(4); if (fop === 'CC' && arg.includes('CA-')) ccNum = arg.split('CA-')[1]; }
        });

        const namesToTicket = paxFilter
          ? [this.state.pnr.elements.names[paxFilter - 1]].filter(Boolean)
          : this.state.pnr.elements.names;

        if (!namesToTicket.length) return 'NO PASSENGERS TO TICKET';

        let output = 'E-TICKET ISSUED';
        namesToTicket.forEach((name, i) => {
          const paxNum = this.state.pnr.elements.names.indexOf(name) + 1;
          const pricing = this.state.pnr.elements.pricing[paxNum];
          const firstSeg = this.state.pnr.elements.itinerary[0];
          const ticketNum = `012${Math.floor(Math.random() * 1000000000).toString().padStart(9, '0')}`;

          this.state.pnr.elements.tickets.push({ num: ticketNum, name, flight: firstSeg?.flight, paxNum });

          output += `\nTKT  ${ticketNum}  ${name}`;
          if (firstSeg) output += `\n${firstSeg.flight}  ${firstSeg.cabin}  ${firstSeg.date}  ${firstSeg.origin}${firstSeg.destination}  HK1`;
          output += `\nFARE: ${pricing?.currency || 'GBP'} ${pricing?.total.toFixed(2) || '0.00'}  TAX: ${pricing?.currency || 'GBP'} ${(pricing?.tax || 0).toFixed(2)}`;
          output += `\nTOTAL: ${pricing?.currency || 'GBP'} ${((pricing?.total || 0) + (pricing?.tax || 0)).toFixed(2)}`;
          output += `\nFOP: ${fop}${ccNum ? ` CA-${ccNum}` : ''}`;
          if (tourCode) output += `\nTOUR CODE: ${tourCode}`;
        });

        this.state.addHistory(`TICKETS ISSUED: ${namesToTicket.length} PASSENGERS`);
        return output;
      }

      handleDisplayTickets(args) {
        if (!this.state.pnr.elements.tickets.length) return 'NO TICKETS IN PNR';
        if (args[0]) {
          const t = this.state.pnr.elements.tickets.find(t => t.num === args[0]);
          return t ? `TICKET: ${t.num}\nNAME: ${t.name}\nFLIGHT: ${t.flight}\nSTATUS: ET` : 'TICKET NOT FOUND';
        }
        return this.state.pnr.elements.tickets.map(t => `${t.num}  ${t.name}  ${t.flight}  ET`).join('\n');
      }

      handleTicketDisplay(args) {
        if (!args[0]) return 'INVALID FORMAT: TWD/TKTNUM';
        const t = this.state.pnr.elements.tickets.find(tk => tk.num === args[0]);
        return t ? `TICKET DISPLAY  ${t.num}
NAME: ${t.name}
FLIGHT: ${t.flight}
STATUS: E-TICKET
ISSUED: ${new Date().toLocaleDateString()}
IATA: 12345678` : 'TICKET NOT FOUND';
      }

      handleVoid(args) {
        if (!args[0]) return 'INVALID FORMAT: TVT/TKTNUM[/PX]';
        return `TICKET VOIDED\n${args[0]}  VOID PROCESSED\nNOTE: VOID ONLY SAME DAY AS ISSUANCE`;
      }

      handleRefund(args) {
        if (!args[0]) return 'INVALID FORMAT: TRF/TKTNUM[/FULL|PART]';
        const type = args[1] || 'FULL';
        return `REFUND PROCESSED\n${args[0]}  ${type} REFUND\nAMOUNT: CALCULATED PER FARE RULES`;
      }

      handleRefundDisplay(args) {
        if (!args[0]) return 'INVALID FORMAT: TRD/TKTNUM';
        return `REFUND DISPLAY FOR ${args[0]}
FARE: 1000.00
TAX: 150.00
PENALTY: 200.00
REFUND AMOUNT: 950.00`;
      }

      handleExchange(args) {
        if (!args[0]) return 'INVALID FORMAT: TXE/TKTNUM[/NEWITIN]';
        return `EXCHANGE PROCESSED\nOLD TICKET: ${args[0]}\nNEW ITINERARY: ${args[1] || 'PENDING'}\nREISSUE REQUIRED: TKT/ET/EXCH`;
      }

      // Queue
      handleQueueCount(args) {
        if (args[0] && !isNaN(args[0])) {
          const q = parseInt(args[0]);
          let total = 0;
          Object.values(this.state.queue.pnrs[q] || {}).forEach(cat => total += cat.length);
          return `QUEUE ${q} COUNT: ${total} PNRs`;
        }
        let output = 'QUEUE COUNT - ALL QUEUES';
        for (let q = 0; q <= 9; q++) {
          let total = 0;
          Object.values(this.state.queue.pnrs[q] || {}).forEach(cat => total += cat.length);
          if (total > 0) output += `\nQ${q}: ${total}`;
        }
        return output;
      }

      handleQueueNext(args) {
        if (!args[0]) return 'INVALID FORMAT: QN/Q[/C]';
        const q = parseInt(args[0]);
        const cat = args[1] ? parseInt(args[1].replace('C','')) : 0;
        const pnr = this.state.getNextQueuePNR(q, cat);
        if (pnr) {
          this.state.queue.currentQueue = q;
          this.state.queue.currentCategory = cat;
          return `QUEUE ${q} CATEGORY ${cat}\nRECLOC: ${pnr.recLoc}  NAME: ${pnr.name}\nPNR RETRIEVED`;
        }
        return `QUEUE ${q} CATEGORY ${cat} - EMPTY`;
      }

      handleQueuePlace(args) {
        if (!this.state.pnr.recordLocator) return 'NO PNR TO QUEUE';
        if (!args[0]) return 'INVALID FORMAT: QE/Q[/C]';
        const q = parseInt(args[0]);
        const cat = args[1] ? parseInt(args[1].replace('C','')) : 0;
        this.state.addToQueue(q, cat, { recLoc: this.state.pnr.recordLocator, name: this.state.pnr.elements.names[0] });
        this.state.addHistory(`PNR QUEUED TO Q${q}C${cat}`);
        return `PNR PLACED ON QUEUE ${q} CATEGORY ${cat}`;
      }

      handleQueueRemove(args) {
        if (args[0]) {
          return `PNR REMOVED FROM QUEUE ${args[0]}`;
        }
        return `PNR REMOVED FROM CURRENT QUEUE ${this.state.queue.currentQueue}`;
      }

      handleQueueList(args) {
        const q = this.state.queue.currentQueue;
        const cat = this.state.queue.currentCategory;
        const pnrs = this.state.queue.pnrs[q]?.[cat] || [];
        if (!pnrs.length) return `QUEUE ${q} CATEGORY ${cat} - EMPTY`;
        return `QUEUE ${q} CATEGORY ${cat}:\n` + pnrs.map((p, i) => `${i+1}. ${p.recLoc}  ${p.name}`).join('\n');
      }

      // Hotel
      handleHotelAvail(args) {
        if (args.length < 3) return 'INVALID FORMAT: HA/CITY/DATE/NIGHTS[/HOTEL]';
        const [city, date, nights, hotel] = args;
        return `HOTEL AVAILABILITY  ${city.toUpperCase()}  ${date.toUpperCase()}  ${nights} NIGHTS
1  HILTON ${city.toUpperCase()}  ${city === 'LON' ? 'LHR' : 'CTY'}  SGL  ${city === 'LON' ? 'GBP' : 'USD'} 185.00  DBL  ${city === 'LON' ? 'GBP' : 'USD'} 220.00
2  MARRIOTT ${city.toUpperCase()}  ${city === 'LON' ? 'CTY' : 'CTY'}  SGL  ${city === 'LON' ? 'GBP' : 'USD'} 210.00  DBL  ${city === 'LON' ? 'GBP' : 'USD'} 250.00
3  HOLIDAY INN  ${city === 'LON' ? 'LHR' : 'CTY'}  SGL  ${city === 'LON' ? 'GBP' : 'USD'} 145.00  DBL  ${city === 'LON' ? 'GBP' : 'USD'} 175.00
4  PREMIER INN  ${city === 'LON' ? 'CTY' : 'CTY'}  SGL  ${city === 'LON' ? 'GBP' : 'USD'} 95.00  DBL  ${city === 'LON' ? 'GBP' : 'USD'} 120.00${hotel ? `\n(FILTERED: ${hotel.toUpperCase()})` : ''}`;
      }

      handleHotelDetails(args) { return 'HOTEL DETAILS: PROPERTY INFO, AMENITIES, POLICIES, CANCELLATION RULES'; }
      handleHotelProperty(args) { return 'HOTEL PROPERTY: DETAILED DESCRIPTION, PHOTOS, REVIEWS, MAP'; }
      handleHotelSell(args) {
        if (args.length < 3) return 'INVALID FORMAT: HS/LINE/ROOMTYPE/RATE';
        return `HOTEL SEGMENT SOLD\nLINE ${args[0]}  ${args[1]}  ${args[2]}  CONFIRMED`;
      }
      handleHotelCancel(args) { return `HOTEL SEGMENT ${args[0]} CANCELLED`; }

      // Car
      handleCarAvail(args) {
        if (args.length < 3) return 'INVALID FORMAT: CA/LOC/DT-TM/DT-TM[/VENDOR]';
        const [loc, pickup, dropoff, vendor] = args;
        return `CAR AVAILABILITY  ${loc.toUpperCase()}  ${pickup}  ${dropoff}${vendor ? `  ${vendor.toUpperCase()}` : ''}
1  HERTZ  ECAR  ${loc === 'LON' ? 'GBP' : 'USD'} 45.00/DAY  CDW INCL  UNLTD KM
2  AVIS  CCAR  ${loc === 'LON' ? 'GBP' : 'USD'} 55.00/DAY  CDW INCL  UNLTD KM
3  ENTERPRISE  ICAR  ${loc === 'LON' ? 'GBP' : 'USD'} 65.00/DAY  CDW INCL  UNLTD KM
4  SIXT  FCAR  ${loc === 'LON' ? 'GBP' : 'USD'} 75.00/DAY  CDW INCL  UNLTD KM`;
      }

      handleCarDetails(args) { return 'CAR DETAILS: VEHICLE SPECS, FEATURES, INSURANCE OPTIONS'; }
      handleCarProperty(args) { return 'CAR VENDOR PROPERTY: LOCATIONS, HOURS, POLICIES'; }
      handleCarSell(args) {
        if (args.length < 3) return 'INVALID FORMAT: CS/LINE/CARTYPE/RATE';
        return `CAR SEGMENT SOLD\nLINE ${args[0]}  ${args[1]}  ${args[2]}  CONFIRMED`;
      }
      handleCarCancel(args) { return `CAR SEGMENT ${args[0]} CANCELLED`; }

      // Misc
      handleTimezone(args) {
        if (!args[0]) return 'INVALID FORMAT: TZ/CITY';
        const zones = { 'LON': 'GMT+0', 'NYC': 'GMT-5', 'LAX': 'GMT-8', 'DXB': 'GMT+4', 'SIN': 'GMT+8', 'HKG': 'GMT+8', 'SYD': 'GMT+11', 'TYO': 'GMT+9', 'PAR': 'GMT+1', 'FRA': 'GMT+1' };
        return `TIME ZONE: ${args[0].toUpperCase()} = ${zones[args[0].toUpperCase()] || 'UNKNOWN'}`;
      }

      handleBaggage(args) {
        if (args.length < 2) return 'INVALID FORMAT: BA/FLIGHT/DATE';
        return `BAGGAGE ALLOWANCE  ${args[0]}  ${args[1]}
CHECKED: 2PC 32KG (BUSINESS) / 2PC 23KG (ECONOMY)
CABIN: 1PC 10KG + PERSONAL ITEM
EXCESS: PER KG CHARGE APPLIES`;
      }

      handleVisa(args) {
        if (args.length < 2) return 'INVALID FORMAT: VI/NAT/DEST';
        return `VISA REQUIREMENTS  ${args[0]} -> ${args[1]}
PASSPORT: REQUIRED (VALID 6 MONTHS)
VISA: ${args[0] === 'IND' && args[1] === 'USA' ? 'REQUIRED - B1/B2 OR ESTA NOT VALID' : 'CHECK EMBASSY'}`;
      }

      handleWeather(args) {
        if (!args[0]) return 'INVALID FORMAT: WE/CITY';
        return `WEATHER FORECAST ${args[0].toUpperCase()}
TODAY: 18C PARTLY CLOUDY
TOMORROW: 16C LIGHT RAIN
3-DAY: 15C OVERCAST`;
      }
    }

    // ============ Terminal Simulator ============
    const terminalOutput = document.getElementById('terminal-output');
    const terminalInput = document.getElementById('terminal-input');
    const quickBtns = document.querySelectorAll('.quick-btn');
    const demoBtns = document.querySelectorAll('.run-demo-btn');
    let scenarioRunning = false;
    let scenarioQueue = [];

    // Initialize state machine
    const galileoState = new GalileoState();
    const fareEngine = new FareEngine();
    const commandProcessor = new CommandProcessor(galileoState, fareEngine, {
      appendOutput: (text, isCommand) => appendOutput(text, isCommand)
    });

      'AV/LON-NYC/15DEC': `FLIGHTS  15DEC  LON  NYC  *AVAILABILITY*
1  BA178  LHR  JFK  1030  1330  77W  0  Y9 B9 M9 H9 Q9 K9
2  AA100  LHR  JFK  1100  1400  772  0  Y7 B7 M7 H7 Q7
3  VS003  LHR  JFK  1230  1530  A359  0  Y5 B5 M5 H5
4  DL001  LHR  JFK  1400  1700  339  0  Y4 B4 M4 H4
5  UA091  LHR  JFK  1530  1830  789  0  Y3 B3 M3 H3
6  BA174  LHR  JFK  1700  2000  77W  0  Y2 B2 M2 H2`,

      'AV/LHR-JFK/15DEC': `FLIGHTS  15DEC  LHR  JFK  *AVAILABILITY*
1  BA178  LHR  JFK  1030  1330  77W  0  Y9 B9 M9 H9 Q9 K9
2  AA100  LHR  JFK  1100  1400  772  0  Y7 B7 M7 H7 Q7
3  VS003  LHR  JFK  1230  1530  A359  0  Y5 B5 M5 H5
4  DL001  LHR  JFK  1400  1700  339  0  Y4 B4 M4 H4
5  UA091  LHR  JFK  1530  1830  789  0  Y3 B3 M3 H3
6  BA174  LHR  JFK  1700  2000  77W  0  Y2 B2 M2 H2`,

      'FQ/LON-NYC': `FARE QUOTE  LON  NYC
FARE BASIS  OW/RT  CURRENCY  AMOUNT  RULES
Y           RT     GBP       845.00  NR/AP14
B           RT     GBP       625.00  NR/AP21/MAX3M
M           RT     GBP       545.00  NR/AP30/MAX1M
H           RT     GBP       485.00  NR/AP45/MAX3W
Q           RT     GBP       425.00  NR/AP60/MAX2W
K           RT     GBP       375.00  NR/AP90/MAX1W`,

      'FQ/LHR-JFK': `FARE QUOTE  LHR  JFK
FARE BASIS  OW/RT  CURRENCY  AMOUNT  RULES
Y           RT     USD       1250.00  NR/AP14
B           RT     USD       950.00   NR/AP21/MAX3M
M           RT     USD       825.00   NR/AP30/MAX1M`,

      'FD': `FARE DISPLAY FOR SELECTED LINE
LINE 1: BA178  LHR-JFK  15DEC
FARE BASIS: Y
CURRENCY: GBP
AMOUNT: 845.00
TAX: 125.00
TOTAL: 970.00
RULES: NR/AP14/MIN3D/MAX1Y
CHANGES: PERMITTED WITH FEE
REFUND: NON-REFUNDABLE`,

      'NM/SMITH/JOHN MR': `NAME FIELD ADDED
1.SMITH/JOHN MR`,

      'AP/LON1234567': `PHONE FIELD ADDED
AP LON1234567`,

      'TK/TL-10DEC/1700': `TICKETING TIME LIMIT SET
TL 10DEC 1700`,

      'RF/JOHN SMITH': `RECEIVED FROM ADDED
RF JOHN SMITH`,

      'SS/1/Y': `SEGMENT SOLD
1 BA178 Y 15DEC LHRJFK HK1  1030 1330  *1A/E*`,

      'SS/1/C': `SEGMENT SOLD
1 BA178 C 15DEC LHRJFK HK1  1030 1330  *1A/E*`,

      'FP': `PNR PRICED SUCCESSFULLY
1.SMITH/JOHN MR  ADT  GBP  970.00
TOTAL: GBP  970.00`,

      'TKT/ET': `E-TICKET ISSUED
TKT  0123456789012  SMITH/JOHN MR
BA178  Y  15DEC  LHRJFK  HK1
FARE: GBP 970.00  TAX: GBP 125.00
TOTAL: GBP 1095.00`,

      '*R': `PNR RETRIEVED - RECLOC: ABC123
1.SMITH/JOHN MR
1 BA178 Y 15DEC LHRJFK HK1  1030 1330
AP LON1234567
TK TL 10DEC 1700
RF JOHN SMITH
FP GBP 970.00
TK 0123456789012 ET`,

      'QN/0': `QUEUE 0 - GENERAL
COUNT: 3 PNRs
1. RECLOC: XYZ789  NAME: BROWN/TOM
2. RECLOC: DEF456  NAME: WILSON/JANE
3. RECLOC: GHI123  NAME: DAVIS/MIKE`,

      'HA/LON/15DEC/3': `HOTEL AVAILABILITY  LON  15DEC  3 NIGHTS
1  HILTON LONDON  LHR  SGL  GBP 185.00  DBL  GBP 220.00
2  MARRIOTT REGENTS  LON  SGL  GBP 210.00  DBL  GBP 250.00
3  HOLIDAY INN  LHR  SGL  GBP 145.00  DBL  GBP 175.00
4  PREMIER INN  LON  SGL  GBP 95.00  DBL  GBP 120.00`,

      'CA/LON/15DEC-1000/18DEC-1000': `CAR AVAILABILITY  LON  15DEC-1000  18DEC-1000
1  HERTZ  ECAR  GBP 45.00/DAY  CDW INCL
2  AVIS  CCAR  GBP 55.00/DAY  CDW INCL
3  ENTERPRISE  ICAR  GBP 65.00/DAY  CDW INCL
4  SIXT  FCAR  GBP 75.00/DAY  CDW INCL`,

      'SI/TRAIN001/PASS123': `SIGN-IN SUCCESSFUL
AGENT: TRAIN001
PCC: DEMO123
DUTY: AGT
TIME: 09:30 GMT`,

      'DN/BA': `DECODE: BA = BRITISH AIRWAYS`,

      'EM/AMERICAN': `ENCODE: AMERICAN = AA`,

      'DN/LON': `DECODE: LON = LONDON (ALL AIRPORTS)
LHR - HEATHROW
LGW - GATWICK
STN - STANSTED
LTN - LUTON
LCY - CITY`,

      'FR/YRTEE': `FARE RULES FOR YRTEE
CATEGORY: ECONOMY FULL FARE
ADVANCE PURCHASE: 14 DAYS
MINIMUM STAY: 3 DAYS / SUNDAY RULE
MAXIMUM STAY: 1 YEAR
CHANGES: PERMITTED - FEE GBP 50.00
REFUND: NON-REFUNDABLE
ENDORSEMENTS: NONREF/CHGFEE`,

      'SR/MEAL-VGML/P1': `SSR ADDED
SR MEAL-VGML/P1`,

      'SM/1': `SEAT MAP  BA178  15DEC  LHR-JFK  77W
BUSINESS (48 seats):  1A 1K 2A 2K 3A 3K 4A 4K 5A 5K 6A 6K 7A 7K 8A 8K
PREMIUM ECO (40):   10A 10B 10C 10D 10E 10F 10G 10H 10J 10K
ECONOMY (220):      11A 11B 11C 11D 11E 11F 11G 11H 11J 11K
                    ... (available seats shown as numbers)`,

      'ET': `END TRANSACTION COMPLETE
PNR SAVED - RECLOC: ABC123`,

      'SO': `SIGN OUT COMPLETE
AGENT TRAIN001 SIGNED OUT`,

      'CL': ``,
    };

    // Demo scenarios
    const scenarios = {
      'roundtrip': [
        { cmd: 'AV/LHR-JFK/15DEC/A-BA/C-C', delay: 500 },
        { cmd: 'SS/1/C', delay: 500 },
        { cmd: 'AV/JFK-LHR/22DEC/A-BA/C-C', delay: 500 },
        { cmd: 'SS/1/C', delay: 500 },
        { cmd: 'NM/SMITH/JOHN MR', delay: 300 },
        { cmd: 'AP/LON1234567', delay: 300 },
        { cmd: 'TK/TL-10DEC/1700', delay: 300 },
        { cmd: 'RF/JOHN SMITH', delay: 300 },
        { cmd: 'ET', delay: 300 },
        { cmd: 'FP', delay: 500 },
        { cmd: 'TKT/ET', delay: 500 }
      ],
      'multicity': [
        { cmd: 'AV/LHR-DXB/10JAN/A-EK/C-C', delay: 500 },
        { cmd: 'SS/1/C', delay: 300 },
        { cmd: 'AV/DXB-SIN/15JAN/A-EK/C-C', delay: 500 },
        { cmd: 'SS/1/C', delay: 300 },
        { cmd: 'AV/SIN-LHR/20JAN/A-EK/C-C', delay: 500 },
        { cmd: 'SS/1/C', delay: 300 },
        { cmd: 'NM/SMITH/JOHN MR', delay: 300 },
        { cmd: 'AP/LON1234567', delay: 300 },
        { cmd: 'TK/TL-05JAN/1700', delay: 300 },
        { cmd: 'RF/JOHN SMITH', delay: 300 },
        { cmd: 'ET', delay: 300 }
      ],
      'family': [
        { cmd: 'NM/1SMITH/JOHN MR', delay: 300 },
        { cmd: '2SMITH/JANE MRS', delay: 300 },
        { cmd: '3SMITH/TOM MST/CHD', delay: 300 },
        { cmd: '4SMITH/EMMA MISS/INF/15JAN20', delay: 300 },
        { cmd: 'FP/P1/ADT', delay: 500 },
        { cmd: 'FP/P2/ADT', delay: 500 },
        { cmd: 'FP/P3/CHD', delay: 500 },
        { cmd: 'FP/P4/INF', delay: 500 }
      ],
      'package': [
        { cmd: 'AV/LON-NYC/15DEC/A-BA/C-Y', delay: 500 },
        { cmd: 'SS/1/Y', delay: 300 },
        { cmd: 'HA/NYC/15DEC/5', delay: 500 },
        { cmd: 'HS/1/DBL/STD', delay: 300 },
        { cmd: 'CA/JFK/15DEC-1000/20DEC-1000', delay: 500 },
        { cmd: 'CS/1/FCAR/STD', delay: 300 },
        { cmd: 'NM/SMITH/JOHN MR', delay: 300 },
        { cmd: 'AP/LON1234567', delay: 300 },
        { cmd: 'TK/TL-10DEC/1700', delay: 300 },
        { cmd: 'RF/JOHN SMITH', delay: 300 },
        { cmd: 'ET', delay: 300 },
        { cmd: 'FP', delay: 500 },
        { cmd: 'TKT/ET', delay: 500 }
      ],
      'schedule': [
        { cmd: 'QN/2', delay: 500 },
        { cmd: '*R', delay: 300 },
        { cmd: 'TI/DEP-ARR/DATE', delay: 500 },
        { cmd: 'SK/SEG', delay: 300 },
        { cmd: 'XE/SEG', delay: 300 },
        { cmd: 'AV/DEP-ARR/DATE', delay: 500 },
        { cmd: 'SS/LINE/CLASS', delay: 300 },
        { cmd: 'FP', delay: 500 },
        { cmd: 'TKT/ET/EXCH', delay: 500 },
        { cmd: 'QE/1/C1', delay: 300 }
      ]
    };

    function appendOutput(text, isCommand = false) {
      // Remove cursor line
      const cursorLine = terminalOutput.querySelector('.cursor');
      if (cursorLine) cursorLine.parentElement.remove();

      const lines = text.split('\n');
      lines.forEach(line => {
        const div = document.createElement('div');
        div.className = 'terminal-line';
        if (isCommand) div.classList.add('command');
        else if (line.startsWith('>')) div.classList.add('command');
        else if (line.includes('ERROR') || line.includes('INVALID')) div.classList.add('error');
        else if (line.includes('SUCCESS') || line.includes('COMPLETE') || line.includes('ADDED') || line.includes('SOLD') || line.includes('ISSUED') || line.includes('PRICED')) div.classList.add('success');
        else if (line.includes('FARE') || line.includes('QUOTE') || line.includes('AVAILABILITY')) div.classList.add('info');
        div.textContent = line;
        terminalOutput.appendChild(div);
      });

      // Add new cursor line
      const cursorDiv = document.createElement('div');
      cursorDiv.className = 'terminal-line prompt';
      cursorDiv.innerHTML = '<span class="prompt">></span> <span class="cursor" aria-hidden="true">_</span>';
      terminalOutput.appendChild(cursorDiv);
      terminalOutput.scrollTop = terminalOutput.scrollHeight;
    }

    function processCommand(cmd) {
      const upperCmd = cmd.trim().toUpperCase();

      // Use new command processor for dynamic Galileo behavior
      const result = commandProcessor.process(cmd);

      if (result === '__CLEAR__') {
        // Clear terminal
        terminalOutput.innerHTML = '';
        const cursorDiv = document.createElement('div');
        cursorDiv.className = 'terminal-line prompt';
        cursorDiv.innerHTML = '<span class="prompt">></span> <span class="cursor" aria-hidden="true">_</span>';
        terminalOutput.appendChild(cursorDiv);
        return;
      }

      appendOutput(result);
    }

    function runScenario(scenarioName) {
      if (scenarioRunning) return;
      scenarioRunning = true;
      scenarioQueue = [...scenarios[scenarioName]];

      // Disable all demo buttons
      demoBtns.forEach(btn => btn.disabled = true);
      const activeBtn = document.querySelector(`[data-scenario="${scenarioName}"]`);
      if (activeBtn) activeBtn.textContent = 'Running...';

      appendOutput(`\n=== STARTING DEMO: ${scenarioName.toUpperCase()} ===\n`);

      function runNext() {
        if (scenarioQueue.length === 0) {
          appendOutput('\n=== DEMO COMPLETE ===\n');
          scenarioRunning = false;
          demoBtns.forEach(btn => { btn.disabled = false; btn.textContent = 'Run Demo'; });
          return;
        }

        const step = scenarioQueue.shift();
        appendOutput(`> ${step.cmd}`, true);
        processCommand(step.cmd);
        setTimeout(runNext, step.delay);
      }
      runNext();
    }

    // Event listeners
    terminalInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        const cmd = terminalInput.value.trim();
        if (cmd) {
          appendOutput(`> ${cmd}`, true);
          processCommand(cmd);
          terminalInput.value = '';
        }
      }
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      // Ctrl+K to focus terminal
      if (e.ctrlKey && e.key === 'k') {
        e.preventDefault();
        terminalInput.focus();
      }
      // Escape to clear input
      if (e.key === 'Escape') {
        terminalInput.value = '';
        terminalInput.blur();
      }
    });

    quickBtns.forEach(btn => {
      btn.addEventListener('click', () => processCommand(btn.dataset.cmd));
    });

    demoBtns.forEach(btn => {
      btn.addEventListener('click', () => runScenario(btn.dataset.scenario));
    });

    terminalInput.focus();

    // ============ Sidebar Navigation ============
    const navToggle = document.getElementById('nav-toggle');
    const sidebar = document.getElementById('sidebar');
    const sidebarOverlay = document.getElementById('sidebar-overlay');
    const sidebarLinks = document.querySelectorAll('.sidebar-list a');

    navToggle.addEventListener('click', () => {
      const isOpen = sidebar.classList.toggle('open');
      sidebarOverlay.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen);
    });

    sidebarOverlay.addEventListener('click', () => {
      sidebar.classList.remove('open');
      sidebarOverlay.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });

    // Highlight active sidebar link on scroll
    const sections = document.querySelectorAll('.content-section[id]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          sidebarLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
          });
        }
      });
    }, { rootMargin: '-100px 0px -66%' });

    sections.forEach(section => observer.observe(section));

    // ============ Progress Bar ============
    const progressBar = document.getElementById('progress-bar');
    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = scrollTop / docHeight;
      progressBar.style.transform = `scaleX(${scrollPercent})`;
    });

    // ============ Smooth Scroll for Anchor Links ============
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          // Close mobile sidebar
          sidebar.classList.remove('open');
          sidebarOverlay.classList.remove('open');
          navToggle.setAttribute('aria-expanded', 'false');
          // Update URL
          history.pushState(null, null, targetId);
        }
      });
    });

    // ============ Keyboard Navigation ============
    document.addEventListener('keydown', (e) => {
      // Escape closes mobile sidebar
      if (e.key === 'Escape') {
        sidebar.classList.remove('open');
        sidebarOverlay.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
      // Ctrl/Cmd + K focuses terminal input
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        terminalInput.focus();
      }
    });

    // ============ PWA Support ============
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').catch(() => {});
      });
    }
  