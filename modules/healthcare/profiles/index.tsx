'use client';
import { uType } from "@/components/utils";
import { RootState } from "@/store/store";
import { useSelector } from "react-redux";
import PartnerProfile from "./partner";

export default function Profile() {

    const user = useSelector((i: RootState) => i.user);
    const userLevel = user?.UserLevelSeq;

    if (userLevel === uType.PROVIDER.level) {
        return <PartnerProfile />
    } else {
        return null;
    }
}