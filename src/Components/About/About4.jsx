import parse from 'html-react-parser';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import VideoModal from '../VideoModal/VideoModal';

const About4 = ({MainImg,SubTitle,Title,Content,listTitle1,listTitle2,BoxTitle1,BoxTitle2}) => {


	  const [iframeSrc, setIframeSrc] = useState('about:blank');
	  const [toggle, setToggle] = useState(false);
	
	  const handelClick = () => {
		setIframeSrc("");
		setToggle(!toggle);
	  };
	  const handelClose = () => {
		setIframeSrc('about:blank');
		setToggle(!toggle);
	  };

    return (
			<div className="about-us-area">
				<div className="container">
					<div className="row">
						<div className="col-lg-6">
							<div className="section-title text-left">
								<h5 className="section-sub-title">{SubTitle}</h5>
								<h1 className="section-main-title">{parse(Title)}</h1>
								<p className="section-title-descr">{Content}
								</p>
							</div>
							<div className="about-us-content">
								<div className="solutek-btn">
									<Link to="/contact">EXPLORE MORE
										<div className="solutek-hover-btn hover-bx"></div>
										<div className="solutek-hover-btn hover-bx2"></div>
										<div className="solutek-hover-btn hover-bx3"></div>
										<div className="solutek-hover-btn hover-bx4"></div>
									</Link>
								</div>
							</div>
						</div>
					</div>
				</div>
				<VideoModal
					isTrue={toggle}
					iframeSrc={iframeSrc}
					handelClose={handelClose}        
					></VideoModal>
			</div>
    );
};

export default About4;