import "./PageHeader.css"

function PageHeader(props) {
    return (
        <div className="page-header">
            <div className="page-header-title-container">
                <span className="page-header-title">
                    {props.title}
                </span>
                <span className="page-header-subtitle">
                    {props.subTitle}
                </span>
            </div>
            <div className="page-header-line"></div>
            <div className="page-header-back-arrow-icon"></div>
        </div>
    );
}

export default PageHeader;