import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { createFileRoute, Link } from '@tanstack/react-router';
import {
  ArrowRight,
  Calculator,
  CheckCircle,
  ReceiptIndianRupee,
  Smartphone,
  Users,
} from 'lucide-react';

export const Route = createFileRoute('/')({
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="flex items-center justify-center w-8 h-8 bg-slate-900 rounded-lg">
              <Users className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-slate-900">SplitShare</span>
          </div>
          <Link to="/signup">
            <Button
              variant="outline"
              size="sm"
              className="border-slate-300 text-slate-700 hover:bg-slate-50 bg-transparent"
            >
              Sign Up
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="px-4 py-16 bg-gradient-to-b from-slate-50 to-white">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-slate-900 rounded-full mb-8">
            <Users className="w-10 h-10 text-white" />
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
            Split expenses <span className="text-slate-600">with friends</span>
          </h1>

          <p className="text-lg md:text-xl text-slate-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            Track shared expenses, split bills fairly, and settle up with
            friends. No more awkward money conversations.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/signup" className="w-full">
              <Button size="lg" className="w-full gap-0.5">
                Get Started Free
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 py-16 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Why choose SplitShare?
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Simple, fair, and transparent expense splitting for groups of any
              size.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-slate-100 rounded-lg mb-4">
                  <Calculator className="w-6 h-6 text-slate-700" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">
                  Smart Calculations
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  Automatically calculate who owes what with our intelligent
                  splitting algorithms. No more manual math errors.
                </p>
              </CardContent>
            </Card>

            <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-slate-100 rounded-lg mb-4">
                  <ReceiptIndianRupee className="w-6 h-6 text-slate-700" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">
                  Track Everything
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  Keep detailed records of all shared expenses. Add photos,
                  notes, and categorize spending for complete transparency.
                </p>
              </CardContent>
            </Card>

            <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-slate-100 rounded-lg mb-4">
                  <Smartphone className="w-6 h-6 text-slate-700" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">
                  Mobile First
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  Designed for mobile use. Add expenses on the go, settle up
                  instantly, and stay synced across all devices.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="px-4 py-16 bg-slate-50">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Perfect for any group
            </h2>
            <p className="text-lg text-slate-600">
              Whether it's roommates, travel buddies, or dinner with friends
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <CheckCircle className="w-6 h-6 text-slate-700 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-slate-900 mb-2">
                    Roommate Expenses
                  </h3>
                  <p className="text-slate-600">
                    Split rent, utilities, groceries, and household items fairly
                    among roommates.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <CheckCircle className="w-6 h-6 text-slate-700 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-slate-900 mb-2">
                    Group Travel
                  </h3>
                  <p className="text-slate-600">
                    Track shared costs for flights, hotels, meals, and
                    activities during group trips.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <CheckCircle className="w-6 h-6 text-slate-700 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-slate-900 mb-2">
                    Dinner Parties
                  </h3>
                  <p className="text-slate-600">
                    Split restaurant bills, delivery orders, and party supplies
                    with ease.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <CheckCircle className="w-6 h-6 text-slate-700 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-slate-900 mb-2">
                    Events & Activities
                  </h3>
                  <p className="text-slate-600">
                    Organize group events and split costs for tickets, venues,
                    and supplies.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-16 bg-slate-900">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to split smarter?
          </h2>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Join thousands of users who have simplified their shared expenses
            with SplitShare.
          </p>
          <Link to="/signup">
            <Button
              size="lg"
              variant="secondary"
              className="bg-white text-slate-900 hover:bg-slate-100 px-8 py-3 text-lg"
            >
              Start Splitting Today
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="flex items-center justify-center w-8 h-8 bg-slate-900 rounded-lg">
                <Users className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-slate-900">
                SplitShare
              </span>
            </div>

            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6 text-sm text-slate-600">
              <Link to="/" className="hover:text-slate-900">
                Privacy Policy
              </Link>
              <Link to="/" className="hover:text-slate-900">
                Terms of Service
              </Link>
              <Link to="/" className="hover:text-slate-900">
                Contact
              </Link>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-slate-200 text-center text-sm text-slate-500">
            <p>&copy; 2024 SplitShare. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
