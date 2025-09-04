// import { Injectable } from '@angular/core';
// import axios from 'axios';

// @Injectable({ providedIn: 'root' })
// export class TokenService {
//   private apiKey = 'e25fa67f-a52f-4c33-831e-53e73563d21d';
//   private baseUrl = 'https://pro-api.coinmarketcap.com/v1';

//   async getTokenInfo(symbol: string = 'XPHX') {
//     const res = await axios.get(`${this.baseUrl}/cryptocurrency/info`, {
//       headers: { 'X-CMC_PRO_API_KEY': this.apiKey },
//       params: { symbol },
//     });
//     return res.data;
//   }

//   async getTokenMarket(symbol: string = 'XPHX') {
//     const res = await axios.get(`${this.baseUrl}/cryptocurrency/quotes/latest`, {
//       headers: { 'X-CMC_PRO_API_KEY': this.apiKey },
//       params: { symbol },
//     });
//     return res.data.data[symbol];
//   }

//   async getTokenChart(symbol: string = 'XPHX', range: string = '30d') {

//     return {
//       labels: ['Day 1', 'Day 2', 'Day 3'],
//       prices: [1.2, 1.25, 1.22],
//     };
//   }
// }
