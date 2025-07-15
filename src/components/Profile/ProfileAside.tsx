import { ProfileMenusData } from "@/constants";
import { useNavigate, useParams } from "react-router-dom";

export default function ProfileAside() {
      const navigate = useNavigate()
      const { params } = useParams()

      return (
            <ul className={`p-5 rounded-3xl bg-background border border-[rgba(230,230,230)] w-full flex flex-col gap-2 sticky top-0`}>
                  {ProfileMenusData.map(({ id, name, slug, Icon }, index) =>
                        <li
                              className={`flex gap-2 items-center text-lg text-foreground p-2 rounded-2xl cursor-pointer ${params === slug ? "bg-blue-100/50"
                                    : " "} ${!params && index === 0 && "bg-blue-100/50"}`}
                              key={id}
                              onClick={() => navigate(`/profile/${slug}`)}
                        >
                              {<Icon className="text-xl" />}
                              {name}
                        </li>
                  )}
            </ul>
      )
}
