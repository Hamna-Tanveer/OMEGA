import { FeatureProps } from "@/types/Features";
import { 
  LuShieldCheck, 
  LuCoins, 
  LuPlug, 
  LuZap, 
  LuLock, 
  LuShield 
} from "react-icons/lu";

export const features:FeatureProps[] = [
  {
    icon: LuShieldCheck ,
    title: "Seed Phrase Backup",
    description: "Protect your assets with encrypted seed phrase generation and recovery — keep your control."
  },
  {
    icon: LuCoins ,
    title: "Multi-Currency Support",
    description: "Store and manage multiple cryptocurrencies in one wallet without switching between platforms."
  },
  {
    icon: LuPlug ,
    title: "Seamless Integrations",
    description: "Easily connect your software wallet to Omega's hardware wallet for enhanced security."
  },
  {
    icon: LuZap,
    title: "Instant Transactions",
    description: "Send and receive crypto within seconds, with transparent network fee tracking."
  },
  {
    icon: LuLock ,
    title: "Self-Custody Protection",
    description: "Omega and hold access to your wallet. Omega Wallet never stores your private keys."
  },
  {
    icon: LuShield ,
    title: "Built-in Security Insights",
    description: "Get notified of suspicious activities and learn how to keep your wallet safe."
  }
];