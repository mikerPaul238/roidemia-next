const LoadingIcon = () => {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            xmlnsXlink="http://www.w3.org/1999/xlink"
            className="w-[30px] h-[30px]"
            viewBox="0 0 60 30"
            xmlSpace="preserve"
        >
            <circle fill="#251C1C" stroke="none" cx="6" cy="15" r="6">
                <animate attributeName="opacity" dur="1.3s" values="0;1;0" repeatCount="indefinite" begin="0.1" />
            </circle>
            <circle fill="#251C1C" stroke="none" cx="26" cy="15" r="6">
                <animate attributeName="opacity" dur="1.3s" values="0;1;0" repeatCount="indefinite" begin="0.2" />
            </circle>
            <circle fill="#251C1C" stroke="none" cx="46" cy="15" r="6">
                <animate attributeName="opacity" dur="1.3s" values="0;1;0" repeatCount="indefinite" begin="0.3" />
            </circle>
        </svg>
    );
};
export default LoadingIcon;
