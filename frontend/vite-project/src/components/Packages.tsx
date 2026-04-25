interface Template {
    name: string;
    price: string;
    description: string;
    href?: string;
}

const templates: Template[] = [
    {
        name: "Basic",
        price: "$150",
        description: "3-page site, contact form, Vercel deployment",
        href: ""
    },

    {
        name: "Standard",
        price: "$300",
        description: "Everything in Basic + custom animations, Instagram feed integration, SEO basics",
        href: ""
    },

    {
        name: "Premium",
        price: "$500",
        description: "Everything in Standard + CMS for self-updates, Google Analytics, priority delivery",
        href: ""
    }

]

const Packages = () => {
    return (
      <section id="packages">
        <div className="container">
            <div className="reveal">
                <div className="section-label">Pricing</div>
                <div className="section-title">Packages</div>
                <p className="section-sub">
                    Choose the package that matches your goals, timeline, and launch needs.
                </p>
            </div>

            <div className="packages-grid reveal">
            {templates.map((template) => (
                <div key={template.name} className={`package-card ${template.name.toLowerCase()}`}>
                    <p className="package-name">{template.name}</p>
                    <p className="package-price">{template.price}</p>
                    <p className="package-desc">{template.description}</p>
                </div>
            ))}
            </div>
        </div>
      </section>
    )

}
export  default Packages