import BackButton from "@/components/BackButton"
import ProfileAside from "@/components/Profile/ProfileAside"
import ProfileContent from "@/components/Profile/ProfileContent"
import { styles } from "@/styles/style"
import { useParams } from "react-router-dom";

export default function Profile() {
  const { params } = useParams();
  return (
    <div className={`${styles.container} h-screen`}>
      <BackButton className="mt-[12px]" />
      <div className="w-full grid grid-cols-1 min-[500px]:grid-cols-[1fr_2fr] gap-x-10 gap-y-6">
        <div>
          <ProfileAside />
        </div>
        <div>
          <ProfileContent section={params} />
        </div>
      </div>
    </div>
  )
}
