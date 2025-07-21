import { ProfileMenusData } from "@/constants";
import { useNavigate, useParams } from "react-router-dom";

export default function ProfileAside() {
  const navigate = useNavigate();
  const { params } = useParams();

  return (
    <ul className={`p-5 rounded-3xl bg-background border border-[rgba(230,230,230)] w-full flex flex-col gap-2 cursor-pointer sticky top-0`}>
      {ProfileMenusData.map(({ id, name, slug, Icon }) => (
        <li
          className={`flex gap-2 items-center text-lg text-primary p-2 rounded-2xl cursor-pointer ${
            params === slug || (!params && slug === "") ? "bg-blue-100/50" : ""
          }`}
          key={id}
          onClick={() => navigate(slug ? `/profile/${slug}` : "/profile")}
        >
          <Icon className="text-xl cursor-pointer" />
          {name}
        </li>
      ))}
    </ul>
  );
}
