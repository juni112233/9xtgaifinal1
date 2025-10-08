import AnimatedSection from '@/components/AnimatedSection';

const TermsPage = () => {
  return (
    <div className="bg-white">
      <section className="pt-20 pb-32 px-6">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">
              Terms of Service
            </h1>
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-600 text-center">
                Content coming soon.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default TermsPage;