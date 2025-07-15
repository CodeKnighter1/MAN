import { ProfileMenusData } from '@/constants'
import { useNavigate } from "react-router-dom"
import { FaInstagram, FaLocationDot, FaPhone, FaTelegram, FaWhatsapp } from "react-icons/fa6"

export default function Footer() {
  const navigate = useNavigate()

  return (
    <footer className="w-full bg-[#f5f3ef] dark:bg-[#1a1a1a] text-[#1e293b] dark:text-gray-200 pt-10 pb-6 pl-20 border-t border-gray-200 dark:border-gray-700 font-['Playfair_Display',_serif]">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Upper grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">

          {/* Logo */}
          <div>
            <h1 className="text-3xl font-bold text-[#2c2c2c] dark:text-white mb-4">LOGO</h1>
            <p className="text-sm text-gray-600 dark:text-gray-400 max-w-[90%] md:max-w-[100%]">
              Eng yaxshi taomlar, eng yaxshi xizmat. Sizni kutamiz!
            </p>
          </div>

          {/* Navigatsiya */}
          <div>
            <h2 className="text-xl font-semibold mb-3">Foydali havolalar</h2>
            <ul className="space-y-2">
              {ProfileMenusData.slice(0, 6).map(({ id, name, slug }) => (
                <li
                  key={id}
                  className="hover:underline hover:text-blue-700 dark:hover:text-blue-400 cursor-pointer transition-colors"
                  onClick={() => navigate(`/profile/${slug}`)}
                >
                  {name}
                </li>
              ))}
            </ul>
          </div>

          {/* Aloqa va ijtimoiy */}
          <div>
            <h2 className="text-xl font-semibold mb-3">Aloqa</h2>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <FaPhone className="text-blue-600" />
                +998 77 777 77 77
              </li>
              <li className="flex items-start gap-2">
                <FaLocationDot className="text-red-600 mt-1" />
                <span>
                  Uzbekistan, Tashkent, Yashnobod tumani,<br />
                  Parvoz mahallasi
                </span>
              </li>
            </ul>

            {/* Socials */}
            <div className="mt-6">
              <h3 className="mb-2 font-medium text-sm">Ijtimoiy tarmoqlar:</h3>
              <div className="flex items-center gap-4 text-2xl">
                <a href="#" className="text-pink-600 hover:text-pink-700 transition-transform transform hover:scale-110">
                  <FaInstagram />
                </a>
                <a href="#" className="text-blue-500 hover:text-blue-600 transition-transform transform hover:scale-110">
                  <FaTelegram />
                </a>
                <a href="#" className="text-green-500 hover:text-green-600 transition-transform transform hover:scale-110">
                  <FaWhatsapp />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer bottom */}
        <div className="mt-10 text-center text-sm text-gray-500 dark:text-gray-500">
          © {new Date().getFullYear()} Barcha huquqlar himoyalangan.
        </div>
      </div>
    </footer>
  )
}
