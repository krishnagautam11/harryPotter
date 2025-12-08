import videoBg from '../../images/bg.mp4';

export const VideoBg = () => {
    return (
        <div className="video-background-container">
            <video autoPlay loop muted className="video-element">
                <source src={videoBg} type="video/mp4" />
            </video>
        </div>
    );
};