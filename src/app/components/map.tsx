export default function Map() {
    return (
        <div>
            {/* Google Map */}
            <div className="rounded-3xl overflow-hidden shadow-2xl border border-white/20 backdrop-blur-xl">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7359.139124005052!2d69.7119996!3d22.8317727!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3950d9d2fffcff9f%3A0x2d73c9c68e4b6a5c!2sRHJ4%2B538%2C%20Mundra%2C%20Shiracha%2C%20Gujarat%20370421!5e0!3m2!1sen!2sin!4v1693733854721!5m2!1sen!2sin"
                    width="100%"
                    height="400"
                    style={{ border: 0 }}
                    allowFullScreen={false}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
            </div>
        </div>
    )
}