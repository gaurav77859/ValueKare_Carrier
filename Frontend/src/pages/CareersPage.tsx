import { motion } from "motion/react";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Button } from "../components/ui/button";
import { Loader } from "lucide-react";
import { api } from "../config/api";

interface Career {
  _id: string;
  title: string;
  description: string;
  department: string;
  experience: string;
  jobType: string;
  status: string;
  slug: string;
}

export function CareersPage() {
  const [careers, setCareers] = useState<Career[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCareer, setSelectedCareer] = useState<Career | null>(null);

  useEffect(() => {
    const fetchCareers = async () => {
      try {
        const response = await api.careers.getAll(1, 50);
        setCareers(response.data?.careers || []);
      } catch (err) {
        console.error("Failed to fetch careers:", err);
        toast.error("Failed to load careers. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchCareers();
  }, []);

  const handleApply = (career: Career) => {
    setSelectedCareer(career);
    document.getElementById("application-form")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <div className="pt-20">
      {/* Page Header */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-sm mb-4 opacity-90">
              <a href="/" className="hover:underline">
                Home
              </a>{" "}
              → Careers
            </div>
            <h1 className="text-4xl sm:text-5xl">Careers</h1>
          </motion.div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl mb-4">Join Our Team</h2>
            <p className="text-muted-foreground text-lg mb-8">
              At Value Kare Group, we believe in building a team of passionate,
              skilled, and growth-oriented people. Explore opportunities to work
              with us and make an impact in healthcare, automation, consulting,
              and emerging technologies.
            </p>

            {isLoading ? (
              <div className="flex justify-center items-center py-16">
                <Loader className="w-8 h-8 animate-spin text-primary" />
              </div>
            ) : careers.length > 0 ? (
              <div className="space-y-6">
                {careers.map((career, index) => (
                  <motion.div
                    key={career._id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="border border-border rounded-lg p-6 hover:shadow-lg transition-shadow"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold mb-2">
                          {career.title}
                        </h3>
                        <p className="text-muted-foreground mb-3">
                          {career.description}
                        </p>
                        <div className="flex flex-wrap gap-3">
                          {career.department && (
                            <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
                              {career.department}
                            </span>
                          )}
                          {career.jobType && (
                            <span className="inline-flex items-center rounded-full bg-green-50 px-3 py-1 text-sm font-medium text-green-700">
                              {career.jobType}
                            </span>
                          )}
                          {career.experience && (
                            <span className="inline-flex items-center rounded-full bg-purple-50 px-3 py-1 text-sm font-medium text-purple-700">
                              {career.experience}
                            </span>
                          )}
                        </div>
                      </div>
                      {career.status === "active" && (
                        <Button onClick={() => handleApply(career)}>
                          Apply Now
                        </Button>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="bg-accent rounded-xl p-6 text-foreground">
                <h3 className="text-xl mb-3">We Currently Do Not Have Open Roles</h3>
                <p className="text-muted-foreground">
                  You can still share your resume with us at{" "}
                  <span className="text-primary font-semibold">
                    vikash@valuekare.in
                  </span>{" "}
                  and we'll reach out when a suitable opportunity opens.
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Selected Career Details */}
      {selectedCareer && (
        <section
          id="application-form"
          className="py-20 bg-gray-50"
        >
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl mb-2">Apply for: {selectedCareer.title}</h2>
              <p className="text-muted-foreground mb-8">
                Please fill out the form below and attach your resume. Our team
                will review your application and get back to you soon.
              </p>
            </motion.div>
          </div>
        </section>
      )}
    </div>
  );
}
