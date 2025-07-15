import EmptyIcon from "./Icons/EmptyIcon";

export default function Empty() {
      return (
            <div className="w-full my-3 flex flex-col justify-center items-center gap-5">
                  <EmptyIcon />
                  <p className="max-w-[300px] text-blue-950 text-center">
                        So’rovingiz bo’yicha xech qanday natija topilmad
                  </p>
            </div>
      )
}
