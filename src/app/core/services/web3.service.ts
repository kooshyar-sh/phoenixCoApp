// src/app/core/services/web3.service.ts
import { Injectable } from '@angular/core';
import { ethers } from 'ethers';
import WalletConnectProvider from "@walletconnect/web3-provider";

@Injectable({
  providedIn: 'root'
})
export class Web3Service {
  private provider: ethers.BrowserProvider | null = null;
  private signer: ethers.Signer | null = null;
  private userAddress: string | null = null;

  constructor() {}

  // اتصال به MetaMask
  async connectMetaMask(): Promise<string | null> {
    if ((window as any).ethereum) {
      try {
        await (window as any).ethereum.request({ method: 'eth_requestAccounts' });
        this.provider = new ethers.BrowserProvider((window as any).ethereum);
        this.signer = await this.provider.getSigner();
        this.userAddress = await this.signer.getAddress();
        return this.userAddress;
      } catch (err) {
        console.error("MetaMask connection error:", err);
        return null;
      }
    } else {
      console.warn("MetaMask not found");
      return null;
    }
  }

  // اتصال به WalletConnect
  async connectWalletConnect(): Promise<string | null> {
    try {
      const wcProvider = new WalletConnectProvider({
        rpc: {
          1: "https://mainnet.infura.io/v3/YOUR_INFURA_ID", // Ethereum Mainnet
          56: "https://bsc-dataseed.binance.org/"           // Binance Smart Chain
        }
      });

      await wcProvider.enable();
      this.provider = new ethers.BrowserProvider(wcProvider as any);
      this.signer = await this.provider.getSigner();
      this.userAddress = await this.signer.getAddress();
      return this.userAddress;
    } catch (err) {
      console.error("WalletConnect error:", err);
      return null;
    }
  }

  // گرفتن آدرس کاربر
  getAddress(): string | null {
    return this.userAddress;
  }

  // گرفتن بالانس کاربر
  async getBalance(): Promise<string | null> {
    if (this.signer) {
      const balance = await this.signer.provider.getBalance(this.userAddress!);
      return ethers.formatEther(balance);
    }
    return null;
  }

  // ارسال تراکنش
  async sendTransaction(to: string, amountEth: string): Promise<string | null> {
    if (this.signer) {
      const tx = await this.signer.sendTransaction({
        to,
        value: ethers.parseEther(amountEth)
      });
      return tx.hash;
    }
    return null;
  }
}
