import { notFound } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Play, Clock, Users, Award, CheckCircle, Star } from "lucide-react";
import { sampleCourses } from "@/data/sample-courses";

interface CoursePageProps {
  params: {
    id: string;
  };
}

export default function CoursePage({ params }: CoursePageProps) {
  const course = sampleCourses.find(c => c.id === params.id);

  if (!course) {
    notFound();
  }

  const features = [
    "Lifetime access to course materials",
    "Certificate of completion",
    "Community support",
    "Mobile and desktop access",
    "30-day money-back guarantee"
  ];

  const curriculum = [
    { title: "Introduction to the Technology", duration: "2h 30m", lessons: 5 },
    { title: "Core Concepts and Fundamentals", duration: "4h 15m", lessons: 8 },
    { title: "Hands-on Projects", duration: "3h 45m", lessons: 6 },
    { title: "Advanced Topics", duration: "2h 30m", lessons: 4 },
    { title: "Real-world Applications", duration: "1h 30m", lessons: 3 }
  ];

  return (
    <div className="py-12">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Course Header */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Badge variant="outline">{course.category}</Badge>
                <Badge variant="secondary">{course.level}</Badge>
              </div>
              <h1 className="text-4xl lg:text-5xl font-bold">{course.title}</h1>
              <p className="text-xl text-muted-foreground">{course.description}</p>
              <div className="flex items-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  <span>1,234 students</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span>{course.duration_hours} hours</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span>4.8 (156 reviews)</span>
                </div>
              </div>
            </div>

            {/* Course Video */}
            <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto">
                  <Play className="h-10 w-10 text-primary-foreground" />
                </div>
                <p className="text-lg font-medium">Course Preview</p>
              </div>
            </div>

            {/* Course Description */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">What you'll learn</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Curriculum */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Course Curriculum</h2>
              <div className="space-y-4">
                {curriculum.map((section, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">{section.title}</CardTitle>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>{section.duration}</span>
                          <span>{section.lessons} lessons</span>
                        </div>
                      </div>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </div>

            {/* Instructor */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Instructor</h2>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                      <span className="text-primary-foreground font-bold text-xl">
                        {course.instructor.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold">{course.instructor}</h3>
                      <p className="text-muted-foreground mb-2">Senior Technology Expert</p>
                      <p className="text-sm text-muted-foreground">
                        {course.instructor} is a leading expert in {course.category.toLowerCase()} with over 10 years of experience 
                        in the industry. They have worked with top tech companies and have helped thousands of students 
                        master cutting-edge technologies.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Pricing Card */}
            <Card className="sticky top-8">
              <CardHeader>
                <div className="text-center">
                  <div className="text-4xl font-bold">${course.price}</div>
                  <div className="text-muted-foreground">One-time payment</div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button className="w-full" size="lg">
                  Enroll Now
                </Button>
                <Button variant="outline" className="w-full">
                  Add to Wishlist
                </Button>
                <div className="text-center text-sm text-muted-foreground">
                  30-day money-back guarantee
                </div>
              </CardContent>
            </Card>

            {/* Course Info */}
            <Card>
              <CardHeader>
                <CardTitle>This course includes:</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3">
                  <Play className="h-4 w-4 text-primary" />
                  <span className="text-sm">{course.duration_hours} hours of video content</span>
                </div>
                <div className="flex items-center gap-3">
                  <Award className="h-4 w-4 text-primary" />
                  <span className="text-sm">Certificate of completion</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="h-4 w-4 text-primary" />
                  <span className="text-sm">Lifetime access</span>
                </div>
                <div className="flex items-center gap-3">
                  <Users className="h-4 w-4 text-primary" />
                  <span className="text-sm">Community support</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

