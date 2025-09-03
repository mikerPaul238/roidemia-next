import axiosInstance from '../utils/axiosInstance';

const getThumbnail = async (pid: string, pageObjectId: string, thumbOnly: boolean) => {
    const { data } = await axiosInstance.get(
        `/load_slide_with_page_thumbnail?pid=${pid}&pageObjectId=${pageObjectId}&thumbOnly=${thumbOnly}`
    );
    return data.data;
};

const apInputDataGoogleSlide = async (body: any) => {
    const { data } = await axiosInstance.post(`/merging_data`, body);
    return data.data;
};
const ThumbnailService = {
    getThumbnail,
    apInputDataGoogleSlide,
};

export default ThumbnailService;
