
const Map = () => {
    
    const mapUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3652.0157942859328!2d90.37304707500174!3d23.74681617867285!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6a9190f28b3552c9%3A0x5589a6513762c550!2sQBix!5e0!3m2!1sen!2sbd!4v1754219194567!5m2!1sen!2sbd"
    return (
        <div className="google-map">
            <div className="container-fluid">
                <div className="row">
                    <div className="col-lg-12">
                        <iframe src={mapUrl}  loading="lazy"></iframe>
                    </div>
                </div>
            </div>
        </div> 
    );
};

export default Map;


