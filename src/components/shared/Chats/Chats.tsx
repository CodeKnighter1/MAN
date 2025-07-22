import { BsFillSendFill } from "react-icons/bs";
import { AiFillMessage } from "react-icons/ai";
import { useEffect, useRef, useState } from "react";
// import { BsFillTelephoneFill } from "react-icons/bs";
import { FiPaperclip } from "react-icons/fi";
import { FaXmark } from "react-icons/fa6";

export default function Chats() {
      const [active, setActive] = useState(false)
      const ChatRef = useRef<HTMLDivElement>(null)
      const ButtonRef = useRef<HTMLButtonElement>(null)

      useEffect(() => {
            const handleOutsideClick = (e: MouseEvent) => {
                  if (ChatRef.current && !ChatRef.current.contains(e.target as Node) && ButtonRef.current && !ButtonRef.current.contains(e.target as Node)) {
                        setActive(false)
                  }
            }
            document.addEventListener('mousedown', handleOutsideClick)

            return () => {
                  document.removeEventListener('mousedown', handleOutsideClick)
            }
      }, [active])
      return (
            <div className="fixed left-10 bottom-10 z-[999] flex flex-col gap-5">
                  <div
                        className={`${active ? "max-h-[500px] max-w-[400px] shadow-[0_0_5px_1px_rgba(0,0,0,.2)]" : "max-h-0 max-w-0"} overflow-hidden flex flex-col bg-white w-[310px] lg:w-[370px] duration-500 rounded-2xl`}
                        ref={ChatRef}
                  >
                        <div className="relative border-b border-neutral-300 py-2 px-3">
                              <h3 className="text-center text-[30px] font-sans text-black">Qo‘llab quvvatlash xizmati</h3>
                              <p className="text-center text-green-500">online</p>

                              {/* <button className="absolute top-1/2 left-3 -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-full text-black lg:hover:text-blue-400 lg:hover:scale-120 cursor-pointer ">
                                    <BsFillTelephoneFill />
                              </button> */}
                        </div>

                        <div className="max-h-[400px] h-[50vh]">
                        </div>

                        <div className="flex items-center border-t gap-2 border-neutral-300 py-2 px-3">
                              <div>
                                    <label className="w-[40px] h-[40px] flex items-center justify-center lg:hover:bg-[#00000010] rounded-full cursor-pointer" htmlFor="ChatGetFile">
                                          <FiPaperclip className="text-xl text-black" />
                                    </label>
                                    <input type="file" className="hidden" id="ChatGetFile" />
                              </div>
                              <input type="text" placeholder="Xabar" className="w-4/5 bg-[rgba(230,230,230,.4)] outline-0 border-0 px-4 py-2 rounded-4xl text-black placeholder:text-primary placeholder:font-semibold" />
                              <button className="w-[40px] min-w-[40px] h-[40px] flex items-center justify-center bg-blue-500/90 rounded-full text-white"><BsFillSendFill /></button>
                        </div>
                  </div>

                  <button
                        onClick={() => { setActive(prev => !prev) }}
                        className={`w-[60px] h-[60px] flex items-center justify-center bg-blue-300 rounded-full text-white text-3xl`}
                        ref={ButtonRef}
                  >
                        {active ? <FaXmark /> : <AiFillMessage />}
                  </button>
            </div>
      )
}
