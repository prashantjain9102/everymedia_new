export default function AboutUs() {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      {/* Hero Section */}
      <section className="relative bg-stone-900 text-white py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">About Us</h1>
          <p className="text-xl md:text-2xl leading-relaxed">
            Together, we create experiences. We are a digital consultancy company that crafts engaging and meaningful perception management campaigns for entities that require a compelling voice in communicating with their audience.
          </p>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center">Our Vision</h2>
          <p className="text-lg leading-relaxed text-center">
            Our vision is to bring your vision to life. We are dedicated to optimizing the various tools and technologies at our disposal, channeling our collective energy to create seamless online experiences that elevate your brand to the next level.
          </p>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 px-6 bg-stone-100">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center">Our Values</h2>
          <p className="text-lg leading-relaxed text-center">
            Our values define our beliefs, our personality, our story and serve as internal ways to guide our actions and behaviours. We believe in knowing the authentic version of each of our teammates and celebrating the idiosyncrasies that make each of us unique and special.
          </p>
        </div>
      </section>

      {/* Our Process Section */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Our Process</h2>
          <p className="text-lg leading-relaxed text-center mb-12">
            Every step is taken systematically to give you an end product that'll make you stand out.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-stone-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl font-bold">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-4">Define</h3>
              <p className="text-gray-600">
                From detailed digital and brand assessments to market research, competitor analysis and analytical reports, our comprehensive discovery process explores every opportunity for our clients. Based on this, we chalk out a plan-of-action apt for our client.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-stone-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl font-bold">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-4">Design</h3>
              <p className="text-gray-600">
                After thorough research and crafting multiple routes to reach maximum ROI, we execute the suitable plans in the form of engaging strategies.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-stone-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl font-bold">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-4">Deploy</h3>
              <p className="text-gray-600">
                The launch of the project is just the start. Being a results-oriented company, we analyze and assess our results based on data.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* #Lifeatem Section */}
      <section className="py-16 px-6 bg-stone-100">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8">#Lifeatem</h2>
          <p className="text-lg leading-relaxed mb-8">
            Everymedia is a home to Data Scientists, Tech Architects and Creative Wizards who come together to converse, ideate and work together. We love to revolutionize. We push each other to grow. Together, we get results!
          </p>
          <p className="text-lg leading-relaxed">
            Following our CEO's vision, we make sure that our wheels never stop churning; we make sure that our creativity sees no bounds. From hogging pizzas on late nights to dancing through weekends, we are a team that does not believe in a 10-to-5 job.
          </p>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Achievements</h2>
          <p className="text-lg leading-relaxed text-center mb-8">
            With our inception in 2010, we along with our partners and clients have bagged numerous awards in the social media space.
          </p>
          <div className="text-center mb-12">
            <h3 className="text-2xl font-semibold mb-4">40+ Industry Awards</h3>
            <div className="w-32 h-32 bg-stone-200 rounded-lg mx-auto flex items-center justify-center">
              <span className="text-stone-600">Awards Image</span>
            </div>
          </div>
          <h3 className="text-2xl font-semibold mb-8 text-center">Our Clients</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {/* Placeholder for client logos */}
            {Array.from({ length: 50 }, (_, i) => (
              <div key={i} className="w-20 h-20 bg-stone-200 rounded flex items-center justify-center">
                <span className="text-xs text-stone-600">Logo {i + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-16 px-6 bg-stone-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8">Certifications</h2>
          <div className="bg-white text-stone-900 rounded-lg p-8">
            <h3 className="text-xl font-semibold mb-4">CMM LEVEL 3</h3>
            <p className="text-lg">ISO 9001:2015</p>
          </div>
        </div>
      </section>
    </div>
  );
}