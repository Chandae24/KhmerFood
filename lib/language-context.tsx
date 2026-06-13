'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'

type Language = 'en' | 'kh'

interface Translations {
  [key: string]: {
    [key: string]: string
  }
}

const translations: Translations = {
  en: {
    // Header & Navigation
    home: 'Home',
    menu: 'Menu',
    cart: 'Cart',
    contact: 'Contact',
    signIn: 'Sign In',
    signUp: 'Sign Up',
    logout: 'Logout',
    profile: 'Profile',

    // Hero Section
    heroTitle: "Khmer's Food Restaurant",
    heroSubtitle: 'Discover authentic Khmer cuisine and order online',
    browseMenu: 'Browse Menu',

    // Menu Section
    allCategories: 'All',
    noodles: 'Noodles',
    curries: 'Curries',
    meat: 'Meat',
    rice: 'Rice',
    sandwiches: 'Sandwiches',
    seafood: 'Seafood',
    vegetables: 'Vegetables',
    soups: 'Soups',
    appetizers: 'Appetizers',
    desserts: 'Desserts',
    beverages: 'Beverages',

    // Products
    nomBanhChok: 'Nom Banh Chok',
    amokTrey: 'Amok Trey',
    lokLak: 'Lok Lak',
    saraman: 'Saraman',
    chaCroeung: 'Cha Kroeung',
    khaoSaroy: 'Khao Saroy',
    khaoTom: 'Khao Tom',
    numPang: 'Num Pang',

    // Actions
    addToCart: 'Add to Cart',
    inCart: 'In Cart',
    remove: 'Remove',
    quantity: 'Quantity',
    subtotal: 'Subtotal',
    tax: 'Tax',
    deliveryFee: 'Delivery Fee',
    total: 'Total',

    // Cart & Checkout
    shoppingCart: 'Shopping Cart',
    checkout: 'Checkout',
    proceedToCheckout: 'Proceed to Checkout',
    continueShoppingCart: 'Continue Shopping',
    yourCartIsEmpty: 'Your cart is empty',
    placeOrder: 'Place Order',

    // Checkout Form
    deliveryInformation: 'Delivery Information',
    firstName: 'First Name',
    lastName: 'Last Name',
    email: 'Email',
    phone: 'Phone Number',
    street: 'Street Address',
    city: 'City',
    postalCode: 'Postal Code',
    specialInstructions: 'Special Instructions',

    // Contact Page
    contactUs: 'Contact Us',
    businessHours: 'Business Hours',
    sendMessage: 'Send Message',
    message: 'Message',
    submit: 'Submit',

    // Footer
    aboutUs: 'About Us',
    privacyPolicy: 'Privacy Policy',
    termsOfService: 'Terms of Service',
    followUs: 'Follow Us',
    allRightsReserved: 'All rights reserved',

    // Auth
    createAccount: 'Create Account',
    alreadyHaveAccount: 'Already have an account?',
    dontHaveAccount: "Don't have an account?",
    password: 'Password',
    confirmPassword: 'Confirm Password',
    name: 'Full Name',
  },
  kh: {
    // Header & Navigation
    home: 'ទំព័រដើម',
    menu: 'ម៉ឺនុយ',
    cart: 'រទាក់',
    contact: 'ទំនាក់ទំនង',
    signIn: 'ចូលទៅក្នុង',
    signUp: 'ចុះឈ្មោះ',
    logout: 'ចេញ',
    profile: 'ប្រវត្តិរូប',

    // Hero Section
    heroTitle: "ភោជនីយដ្ឋាននៃម្ហូបឆ្មាខ្មែរ",
    heroSubtitle: 'រកឃើញម្ហូបឆ្មាខ្មែរដើម ហើយបញ្ជាទិញតាមអនឡាញ',
    browseMenu: 'រៀបរាប់ម៉ឺនុយ',

    // Menu Section
    allCategories: 'ទាំងអស់',
    noodles: 'ក្នុងក្រឡុក',
    curries: 'ការក្រឡុក',
    meat: 'សាច់',
    rice: '米',
    sandwiches: 'សាំលិច',
    seafood: 'ឆើង',
    vegetables: 'បន្លែ',
    soups: 'ស៊ុប',
    appetizers: 'ចានម៉ូង',
    desserts: 'ម្ហូបផ្សិត',
    beverages: 'ភេសជ្ជៈ',

    // Products
    nomBanhChok: 'នំបាញ់ឆុក',
    amokTrey: 'អាម៉ុកត្រី',
    lokLak: 'លក់ឡក់',
    saraman: 'សរ័ម៉ាន',
    chaCroeung: 'ឆាក្រៀង',
    khaoSaroy: 'ខ្អoVN',
    khaoTom: 'ខ្ទoម',
    numPang: 'នំប៉ាង',

    // Actions
    addToCart: 'បន្ថែមទៅរទាក់',
    inCart: 'នៅក្នុងរទាក់',
    remove: 'យក​ចេញ',
    quantity: 'បរិមាណ',
    subtotal: 'ចំនួននៃរង្វង់រង',
    tax: 'ពន្ធ',
    deliveryFee: 'ឹ្ល ដឹកជញ្ជូន',
    total: 'សរុប',

    // Cart & Checkout
    shoppingCart: 'រទាក់ទិញឈានទៅ',
    checkout: 'ការចេញ',
    proceedToCheckout: 'ឈានទៅការចេញ',
    continueShoppingCart: 'បន្តទិញឈានទៅ',
    yourCartIsEmpty: 'រទាក់របស់អ្នកគឺទទេ',
    placeOrder: 'ដាក់បញ្ជា',

    // Checkout Form
    deliveryInformation: 'ព័ត៌មានដឹកជញ្ជូន',
    firstName: 'ឈ្មោះដំបូង',
    lastName: 'ឈ្មោះចុងក្រោយ',
    email: 'អ៊ីមែល',
    phone: 'លេខទូរស័ព្ទ',
    street: 'ផ្លូវ',
    city: 'ក្រុង',
    postalCode: 'លេខកូដប្រៃษ្ឋ',
    specialInstructions: 'សេចក្តីណែនាំពិសេស',

    // Contact Page
    contactUs: 'ទំនាក់ទំនងយើងខ្ញុំ',
    businessHours: 'ម៉ោងលក់ប្រែប្រួល',
    sendMessage: 'ផ្ញើសារ',
    message: 'សារ',
    submit: 'ដាក់ស្នើ',

    // Footer
    aboutUs: 'អំពីយើងខ្ញុំ',
    privacyPolicy: 'គោលការណ៍ឯកជនភាព',
    termsOfService: 'លក្ខខណ្ឌផ្លាស់ប្តូរសេវាកម្ម',
    followUs: 'ធ្វើតាមយើងខ្ញុំ',
    allRightsReserved: 'រក្សាសិទ្ធិទាំងអស់',

    // Auth
    createAccount: 'បង្កើតគណនី',
    alreadyHaveAccount: 'មានគណនីរួចហើយ?',
    dontHaveAccount: 'មិនមានគណនីទេ?',
    password: 'ពាក្យសម្ងាត់',
    confirmPassword: 'បញ្ជាក់ពាក្យសម្ងាត់',
    name: 'ឈ្មោះពេញលេញ',
  },
}

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const saved = localStorage.getItem('language') as Language | null
    if (saved) {
      setLanguageState(saved)
    }
  }, [])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    localStorage.setItem('language', lang)
  }

  const t = (key: string): string => {
    return translations[language]?.[key] || translations['en'][key] || key
  }

  if (!mounted) {
    return <>{children}</>
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return context
}
