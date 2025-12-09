function Banner(props) {
    return ( 
        <section className="banner" style={ {backgroundImage: `url(${props.image})` }}>
            <div className="banner-overlay"></div>
                <p className="banner-text">{props.text}</p>
        </section>
      )
    }

export default Banner;