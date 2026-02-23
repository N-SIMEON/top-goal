export default function MembershipPage() {
  const plans = [
    {
      name: "Free Plan",
      price: "$0/month",
      features: ["Access to Unit 1", "Community Support", "Basic Resources"],
    },
    {
      name: "Pro Plan",
      price: "$9.99/month",
      features: ["All Lessons", "Certificates", "Priority Support"],
    },
  ];

  return (
    <section className="max-w-5xl mx-auto px-2 py-16 text-center">
      <h1 className="text-4xl font-bold text-primary mb-12">
        Membership Plans
      </h1>
      <div className="grid md:grid-cols-2 gap-8">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className="bg-card text-card-foreground p-8 rounded-2xl border border-gray-200 shadow-md hover:border-primary hover:shadow-lg transition-all duration-300"
          >
            <h2 className="text-2xl font-semibold mb-2">{plan.name}</h2>
            <p className="text-3xl font-bold text-primary mb-6">{plan.price}</p>
            <ul className="space-y-2 text-gray-500 text-center">
              {plan.features.map((feature) => (
                <li key={feature}>• {feature}</li>
              ))}
            </ul>
            <button className="mt-6 bg-primary text-white px-6 py-2 rounded-full font-semibold shadow hover:scale-105 hover:shadow-lg transition-transform duration-300">
              Join Now
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
