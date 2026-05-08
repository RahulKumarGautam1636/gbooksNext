'use client';
import { MyModal } from "@/components/modals";
import Login from "./login";
import SampleCollection from "./sampleCollection";

const Modals = () => {

    return (
        <>
            <MyModal name='LOGIN' classes='lg:py-10' containerClass={'w-full max-w-[55rem]'} child={<Login />} />
            <MyModal name='SAMPLE_COLLECTION' classes='lg:py-10' containerClass={'w-full max-w-[55rem]'} closeIcon={true} closeIconClass='top-4 right-4 text-white lg:text-gray-700' close child={<SampleCollection />} />
        </>
    )
}

export default Modals;
