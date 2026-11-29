import React from 'react'

const Signature = () => {
    return (
        <section className="signature-section" id="collections">
            <div className="signature-bg-text">SIGNATURE</div>

            <div className="signature-header">
                <div className="eyebrow">The Ultimate Experience</div>
                <h2>Signature <em>Items</em></h2>
            </div>

            <div className="signature-grid">
                {/* Card 1 */}
                <div className="signature-card">
                    <div className="signature-card-image">
                        <span className="signature-card-badge">Best Seller</span>
                        <img src="https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=800&auto=format&fit=crop" alt="Signature Caramel Latte" loading="lazy" />
                    </div>
                    <h3>Signature Caramel Latte</h3>
                    <p>Velvety espresso layered with steamed milk and our house-made caramel, finished with a dusting of sea salt.</p>
                    <div className="signature-card-footer">
                        <span className="signature-price">$6.50</span>
                        <a href="#order" className="signature-link">
                            Explore
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                        </a>
                    </div>
                </div>

                {/* Card 2 */}
                <div className="signature-card">
                    <div className="signature-card-image">
                        <span className="signature-card-badge">New</span>
                        <img src="https://images.unsplash.com/photo-1572442388796-11668a67e53d?q=80&w=800&auto=format&fit=crop" alt="Classic Cappuccino" loading="lazy" />
                    </div>
                    <h3>Classic Cappuccino</h3>
                    <p>Equal parts rich espresso, velvety steamed milk, and airy foam — a timeless Italian classic done right.</p>
                    <div className="signature-card-footer">
                        <span className="signature-price">$5.25</span>
                        <a href="#order" className="signature-link">
                            Explore
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                        </a>
                    </div>
                </div>

                {/* Card 3 */}
                <div className="signature-card">
                    <div className="signature-card-image">
                        <span className="signature-card-badge">Fan Favorite</span>
                        <img src="https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?q=80&w=800&auto=format&fit=crop" alt="Velvet Mocha" loading="lazy" />
                    </div>
                    <h3>Velvet Mocha</h3>
                    <p>Rich dark chocolate melted into espresso, topped with silky microfoam and a swirl of cocoa.</p>
                    <div className="signature-card-footer">
                        <span className="signature-price">$6.00</span>
                        <a href="#order" className="signature-link">
                            Explore
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>

            <div className="ultimate-banner">
                <h3>This Is The <span>Ultimate</span> Coffee Experience.</h3>
                <p>Every cup is a journey — from the first aroma to the last sip. Crafted slowly, enjoyed fully.</p>
            </div>
        </section>
    )
}

export default Signature
