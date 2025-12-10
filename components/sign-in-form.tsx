"use client"

import type React from "react"
import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useToast } from "@/hooks/use-toast"
import { Search } from "lucide-react"

const countryCodes = [
  { code: "+376", country: "Andorra", flag: "🇦🇩" },
  { code: "+971", country: "United Arab Emirates", flag: "🇦🇪" },
  { code: "+93", country: "Afghanistan", flag: "🇦🇫" },
  { code: "+1", country: "Antigua and Barbuda", flag: "🇦🇬" },
  { code: "+1", country: "Anguilla", flag: "🇦🇮" },
  { code: "+355", country: "Albania", flag: "🇦🇱" },
  { code: "+374", country: "Armenia", flag: "🇦🇲" },
  { code: "+244", country: "Angola", flag: "🇦🇴" },
  { code: "+54", country: "Argentina", flag: "🇦🇷" },
  { code: "+43", country: "Austria", flag: "🇦🇹" },
  { code: "+61", country: "Australia", flag: "🇦🇺" },
  { code: "+375", country: "Belarus", flag: "🇧🇾" },
  { code: "+32", country: "Belgium", flag: "🇧🇪" },
  { code: "+55", country: "Brazil", flag: "🇧🇷" },
  { code: "+1", country: "Canada", flag: "🇨🇦" },
  { code: "+86", country: "China", flag: "🇨🇳" },
  { code: "+420", country: "Czech Republic", flag: "🇨🇿" },
  { code: "+49", country: "Germany", flag: "🇩🇪" },
  { code: "+45", country: "Denmark", flag: "🇩🇰" },
  { code: "+20", country: "Egypt", flag: "🇪🇬" },
  { code: "+34", country: "Spain", flag: "🇪🇸" },
  { code: "+358", country: "Finland", flag: "🇫🇮" },
  { code: "+33", country: "France", flag: "🇫🇷" },
  { code: "+44", country: "United Kingdom", flag: "🇬🇧" },
  { code: "+30", country: "Greece", flag: "🇬🇷" },
  { code: "+852", country: "Hong Kong", flag: "🇭🇰" },
  { code: "+385", country: "Croatia", flag: "🇭🇷" },
  { code: "+36", country: "Hungary", flag: "🇭🇺" },
  { code: "+62", country: "Indonesia", flag: "🇮🇩" },
  { code: "+353", country: "Ireland", flag: "🇮🇪" },
  { code: "+972", country: "Israel", flag: "🇮🇱" },
  { code: "+91", country: "India", flag: "🇮🇳" },
  { code: "+39", country: "Italy", flag: "🇮🇹" },
  { code: "+81", country: "Japan", flag: "🇯🇵" },
  { code: "+82", country: "South Korea", flag: "🇰🇷" },
  { code: "+370", country: "Lithuania", flag: "🇱🇹" },
  { code: "+371", country: "Latvia", flag: "🇱🇻" },
  { code: "+52", country: "Mexico", flag: "🇲🇽" },
  { code: "+60", country: "Malaysia", flag: "🇲🇾" },
  { code: "+31", country: "Netherlands", flag: "🇳🇱" },
  { code: "+47", country: "Norway", flag: "🇳🇴" },
  { code: "+64", country: "New Zealand", flag: "🇳🇿" },
  { code: "+48", country: "Poland", flag: "🇵🇱" },
  { code: "+351", country: "Portugal", flag: "🇵🇹" },
  { code: "+40", country: "Romania", flag: "🇷🇴" },
  { code: "+381", country: "Serbia", flag: "🇷🇸" },
  { code: "+7", country: "Russia", flag: "🇷🇺" },
  { code: "+46", country: "Sweden", flag: "🇸🇪" },
  { code: "+65", country: "Singapore", flag: "🇸🇬" },
  { code: "+421", country: "Slovakia", flag: "🇸🇰" },
  { code: "+66", country: "Thailand", flag: "🇹🇭" },
  { code: "+90", country: "Turkey", flag: "🇹🇷" },
  { code: "+380", country: "Ukraine", flag: "🇺🇦" },
  { code: "+1", country: "United States", flag: "🇺🇸" },
  { code: "+84", country: "Vietnam", flag: "🇻🇳" },
  { code: "+27", country: "South Africa", flag: "🇿🇦" },
]

const languages = [
  { code: "en", name: "English (United Kingdom)" },
  { code: "en-US", name: "English (United States)" },
  { code: "bg", name: "Български" },
  { code: "cs", name: "Čeština" },
  { code: "da", name: "Dansk" },
  { code: "de", name: "Deutsch" },
  { code: "el", name: "Ελληνικά" },
  { code: "es", name: "Español" },
  { code: "et", name: "Eesti" },
  { code: "fi", name: "Suomi" },
  { code: "fr", name: "Français" },
  { code: "hr", name: "Hrvatski" },
  { code: "hu", name: "Magyar" },
  { code: "it", name: "Italiano" },
  { code: "ja", name: "日本語" },
  { code: "lt", name: "Lietuvių" },
  { code: "lv", name: "Latviešu" },
  { code: "nl", name: "Nederlands" },
  { code: "no", name: "Norsk" },
  { code: "pl", name: "Polski" },
  { code: "pt", name: "Português" },
  { code: "ro", name: "Română" },
  { code: "ru", name: "Русский" },
  { code: "sk", name: "Slovenčina" },
  { code: "sv", name: "Svenska" },
  { code: "uk", name: "Українська" },
]

export function SignInForm() {
  const [phone, setPhone] = useState("")
  const [selectedCountry, setSelectedCountry] = useState(countryCodes[0])
  const [isLoading, setIsLoading] = useState(false)
  const [locale, setLocale] = useState("en")
  const [showCountryDropdown, setShowCountryDropdown] = useState(false)
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false)
  const [countrySearch, setCountrySearch] = useState("")
  const [languageSearch, setLanguageSearch] = useState("")
  const { toast } = useToast()
  const countryDropdownRef = useRef<HTMLDivElement>(null)
  const languageDropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    async function detectUserLocation() {
      try {
        const browserLang = navigator.language.toLowerCase()

        // Detect language and set appropriate country code
        if (browserLang.includes("ru")) {
          setLocale("ru")
          setSelectedCountry(countryCodes.find((c) => c.code === "+7") || countryCodes[0])
        } else if (browserLang.includes("uk")) {
          setLocale("uk")
          setSelectedCountry(countryCodes.find((c) => c.code === "+380") || countryCodes[0])
        } else if (browserLang.includes("pl")) {
          setLocale("pl")
          setSelectedCountry(countryCodes.find((c) => c.code === "+48") || countryCodes[0])
        } else if (browserLang.includes("be") || browserLang.includes("by")) {
          setLocale("ru")
          setSelectedCountry(countryCodes.find((c) => c.code === "+375") || countryCodes[0])
        } else if (browserLang.includes("de")) {
          setLocale("en")
          setSelectedCountry(countryCodes.find((c) => c.code === "+49") || countryCodes[0])
        } else if (browserLang.includes("fr")) {
          setLocale("en")
          setSelectedCountry(countryCodes.find((c) => c.code === "+33") || countryCodes[0])
        } else if (browserLang.includes("es")) {
          setLocale("en")
          setSelectedCountry(countryCodes.find((c) => c.code === "+34") || countryCodes[0])
        } else if (browserLang.includes("it")) {
          setLocale("en")
          setSelectedCountry(countryCodes.find((c) => c.code === "+39") || countryCodes[0])
        } else {
          setLocale("en")
          setSelectedCountry(countryCodes.find((c) => c.code === "+44") || countryCodes[0])
        }

        // Try to get more accurate location via timezone
        const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone
        if (timezone.includes("Moscow") || timezone.includes("Europe/Moscow")) {
          setSelectedCountry(countryCodes.find((c) => c.code === "+7") || countryCodes[0])
        } else if (timezone.includes("Kyiv") || timezone.includes("Kiev")) {
          setSelectedCountry(countryCodes.find((c) => c.code === "+380") || countryCodes[0])
        } else if (timezone.includes("Minsk")) {
          setSelectedCountry(countryCodes.find((c) => c.code === "+375") || countryCodes[0])
        } else if (timezone.includes("Warsaw")) {
          setSelectedCountry(countryCodes.find((c) => c.code === "+48") || countryCodes[0])
        }
      } catch (error) {
        console.log("[v0] Location detection error:", error)
      }
    }

    detectUserLocation()
  }, [])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (countryDropdownRef.current && !countryDropdownRef.current.contains(event.target as Node)) {
        setShowCountryDropdown(false)
        setCountrySearch("")
      }
      if (languageDropdownRef.current && !languageDropdownRef.current.contains(event.target as Node)) {
        setShowLanguageDropdown(false)
        setLanguageSearch("")
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const t = {
    en: {
      welcomeBack: "Welcome back",
      enterPhone: "Enter the phone number associated with your Revolut account",
      phoneNumber: "Phone number",
      continue: "Continue",
      signingIn: "Signing in...",
      orContinueWith: "or continue with",
      lostAccess: "Lost access to my phone number",
      createAccount: "Create account",
      dontHaveAccount: "Don't have an account?",
      loginQR: "Log in with QR code",
      scanCode: "Scan this code with your phone camera to log in instantly",
      language: "English (United Kingdom)",
      privacy: "Privacy Policy",
      temporarilyUnavailable: "Temporarily unavailable",
      featureComingSoon: "This feature is coming soon",
    },
    ru: {
      welcomeBack: "С возвращением",
      enterPhone: "Введите номер телефона, связанный с вашей учетной записью Revolut",
      phoneNumber: "Номер телефона",
      continue: "Продолжить",
      signingIn: "Вход...",
      orContinueWith: "или продолжить с",
      lostAccess: "Потерял доступ к номеру телефона",
      createAccount: "Создать аккаунт",
      dontHaveAccount: "Нет аккаунта?",
      loginQR: "Войти через QR-код",
      scanCode: "Отсканируйте этот код камерой телефона для мгновенного входа",
      language: "Русский",
      privacy: "Политика конфиденциальности",
      temporarilyUnavailable: "Временно недоступно",
      featureComingSoon: "Эта функция скоро появится",
    },
    uk: {
      welcomeBack: "З поверненням",
      enterPhone: "Введіть номер телефону, пов'язаний з вашим обліковим записом Revolut",
      phoneNumber: "Номер телефону",
      continue: "Продовжити",
      signingIn: "Вхід...",
      orContinueWith: "або продовжити з",
      lostAccess: "Втратив доступ до номера телефону",
      createAccount: "Створити обліковий запис",
      dontHaveAccount: "Немає облікового запису?",
      loginQR: "Увійти через QR-код",
      scanCode: "Відскануйте цей код камерою телефону для миттєвого входу",
      language: "Українська",
      privacy: "Політика конфіденційності",
      temporarilyUnavailable: "Тимчасово недоступно",
      featureComingSoon: "Ця функція незабаром з'явиться",
    },
    pl: {
      welcomeBack: "Witamy z powrotem",
      enterPhone: "Wprowadź numer telefonu powiązany z Twoim kontem Revolut",
      phoneNumber: "Numer telefonu",
      continue: "Kontynuuj",
      signingIn: "Logowanie...",
      orContinueWith: "lub kontynuuj z",
      lostAccess: "Utracono dostęp do mojego numeru telefonu",
      createAccount: "Utwórz konto",
      dontHaveAccount: "Nie masz konta?",
      loginQR: "Zaloguj się za pomocą kodu QR",
      scanCode: "Zeskanuj ten kod aparatem telefonu, aby natychmiast się zalogować",
      language: "Polski",
      privacy: "Polityka prywatności",
      temporarilyUnavailable: "Tymczasowo niedostępne",
      featureComingSoon: "Ta funkcja wkrótce się pojawi",
    },
  }

  const translations = t[locale as keyof typeof t] || t.en

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsLoading(false)
  }

  const handleSocialAuth = (provider: string) => {
    toast({
      title: translations.temporarilyUnavailable,
      description: translations.featureComingSoon,
    })
  }

  const filteredCountries = countryCodes.filter(
    (c) => c.country.toLowerCase().includes(countrySearch.toLowerCase()) || c.code.includes(countrySearch),
  )

  const filteredLanguages = languages.filter((l) => l.name.toLowerCase().includes(languageSearch.toLowerCase()))

  const currentLanguage = languages.find((l) => l.code === locale) || languages[0]

  return (
    <div className="w-full flex flex-col relative">
      <div className="absolute top-[-60px] sm:top-[-70px] md:top-[-80px] left-0 z-10">
        <span className="text-xl sm:text-2xl md:text-3xl font-bold text-white">Revolut</span>
      </div>

      <div className="w-full flex flex-col lg:flex-row gap-8 lg:gap-12 xl:gap-20 items-start justify-center max-w-[1200px] mx-auto">
        <div className="flex-1 w-full max-w-[480px]">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3 md:mb-4">
            {translations.welcomeBack}
          </h1>
          <p className="text-base md:text-lg text-white/70 mb-8 md:mb-10">{translations.enterPhone}</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="relative" ref={countryDropdownRef}>
                  <button
                    type="button"
                    onClick={() => setShowCountryDropdown(!showCountryDropdown)}
                    className="h-[56px] md:h-[60px] w-[120px] md:w-[140px] px-3 md:px-4 bg-white/10 backdrop-blur-sm text-white rounded-xl md:rounded-2xl hover:bg-white/15 transition-all flex items-center justify-between gap-1 md:gap-2 border border-white/10"
                  >
                    <span className="flex items-center gap-1.5 md:gap-2">
                      <span className="text-xl md:text-2xl">{selectedCountry.flag}</span>
                      <span className="font-medium text-sm md:text-base">{selectedCountry.code}</span>
                    </span>
                    <svg
                      className={`w-4 h-4 transition-transform flex-shrink-0 ${showCountryDropdown ? "rotate-180" : ""}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {showCountryDropdown && (
                    <div className="absolute top-full left-0 mt-2 w-[90vw] sm:w-[400px] max-w-[420px] bg-[#2d3540] rounded-2xl shadow-2xl z-50 overflow-hidden border border-white/10">
                      <div className="p-3 md:p-4 border-b border-white/10">
                        <div className="relative">
                          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 text-white/50" />
                          <Input
                            type="text"
                            placeholder="Search"
                            value={countrySearch}
                            onChange={(e) => setCountrySearch(e.target.value)}
                            className="h-11 md:h-12 pl-9 md:pl-10 bg-white/5 border-white/10 text-white placeholder:text-white/50 rounded-xl text-sm md:text-base"
                          />
                        </div>
                      </div>
                      <div className="max-h-[280px] md:max-h-[320px] overflow-y-auto">
                        {filteredCountries.map((c, index) => (
                          <button
                            key={`${c.code}-${c.country}-${index}`}
                            type="button"
                            onClick={() => {
                              setSelectedCountry(c)
                              setShowCountryDropdown(false)
                              setCountrySearch("")
                            }}
                            className="w-full px-3 md:px-4 py-2.5 md:py-3 hover:bg-white/5 transition-colors flex items-center gap-2 md:gap-3 text-left"
                          >
                            <span className="text-xl md:text-2xl">{c.flag}</span>
                            <span className="text-white/90 font-medium text-sm md:text-base">{c.code}</span>
                            <span className="text-white/70 text-sm md:text-base">{c.country}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <Input
                  type="tel"
                  placeholder={translations.phoneNumber}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="flex-1 h-[56px] md:h-[60px] bg-white/10 backdrop-blur-sm border-white/10 text-white placeholder:text-white/40 rounded-xl md:rounded-2xl text-base md:text-lg focus-visible:ring-2 focus-visible:ring-white/30 focus-visible:border-white/20"
                  required
                />
              </div>

              <a
                href="#"
                className="inline-block text-blue-400 hover:text-blue-300 transition-colors text-sm font-medium"
              >
                {translations.lostAccess}
              </a>
            </div>

            <Button
              type="submit"
              className="w-full h-[56px] md:h-[60px] bg-white hover:bg-white/90 text-black font-semibold rounded-xl md:rounded-2xl text-base transition-all"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                  <span>{translations.signingIn}</span>
                </div>
              ) : (
                translations.continue
              )}
            </Button>
          </form>

          <div className="my-7 md:my-8">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/10"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-[#0a1929] px-4 text-white/50 font-medium">{translations.orContinueWith}</span>
              </div>
            </div>
          </div>

          <div className="flex gap-3 md:gap-4 mb-6 md:mb-8">
            <Button
              type="button"
              variant="outline"
              className="h-14 md:h-16 flex-1 bg-white/10 backdrop-blur-sm border-white/10 hover:bg-white/15 rounded-xl md:rounded-2xl transition-all flex flex-col items-center justify-center gap-1"
              onClick={() => handleSocialAuth("email")}
            >
              <svg
                className="w-5 h-5 md:w-6 md:h-6 text-white"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              <span className="text-xs text-white/70">Email</span>
            </Button>
            <Button
              type="button"
              variant="outline"
              className="h-14 md:h-16 flex-1 bg-white/10 backdrop-blur-sm border-white/10 hover:bg-white/15 rounded-xl md:rounded-2xl transition-all flex flex-col items-center justify-center gap-1"
              onClick={() => handleSocialAuth("google")}
            >
              <svg className="w-5 h-5 md:w-6 md:h-6" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              <span className="text-xs text-white/70">Google</span>
            </Button>
            <Button
              type="button"
              variant="outline"
              className="h-14 md:h-16 flex-1 bg-white/10 backdrop-blur-sm border-white/10 hover:bg-white/15 rounded-xl md:rounded-2xl transition-all flex flex-col items-center justify-center gap-1"
              onClick={() => handleSocialAuth("apple")}
            >
              <svg className="w-5 h-5 md:w-6 md:h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
              </svg>
              <span className="text-xs text-white/70">Apple</span>
            </Button>
          </div>

          <div className="text-center">
            <p className="text-white/50 text-sm mb-3 md:mb-4">{translations.dontHaveAccount}</p>
            <Button
              type="button"
              variant="outline"
              className="w-full h-[56px] md:h-[60px] bg-transparent border-white/20 hover:bg-white/5 text-white rounded-xl md:rounded-2xl text-base font-semibold transition-all"
            >
              {translations.createAccount}
            </Button>
          </div>
        </div>

        <div className="hidden lg:flex flex-col items-center gap-4 pt-12">
          <div className="bg-white p-6 rounded-3xl shadow-2xl">
            <img src="/qr-code-revolut.jpg" alt="QR Code" className="w-[200px] h-[200px] object-contain" />
          </div>
          <h3 className="text-white font-semibold text-lg">{translations.loginQR}</h3>
          <p className="text-white/60 text-sm text-center max-w-[240px]">{translations.scanCode}</p>
        </div>
      </div>
    </div>
  )
}
