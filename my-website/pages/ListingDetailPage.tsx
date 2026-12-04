// ds-page-plan: docs/plans/pages/AirbnbClone.md abc7c9b008ee0d7a27945149365d8d59e583f51a5fdfc17cc7a84391f003a118
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Navigation } from "@/components/Navigation";
import { Text } from "@/components/Text";
import { Tabs } from "@/components/Tabs";
import "./ListingDetailPage.css";

export default function ListingDetailPage() {
  const handleReserve = () => { /* Show demo confirmation message */ };
  const handleInspirationTabChange = () => { /* Select inspiration tab; nothing else changes */ };

  const destinations = [
    { city: "Washington", type: "Apartment rentals" },
    { city: "West Palm Beach", type: "Cottage rentals" },
    { city: "Savannah", type: "Villa rentals" },
    { city: "Manhattan", type: "Vacation rentals" },
    { city: "Kansas City", type: "Apartment rentals" },
    { city: "Destin", type: "House rentals" },
    { city: "Amsterdam", type: "Apartment rentals" },
    { city: "St. Petersburg", type: "Cottage rentals" },
    { city: "Las Vegas", type: "House rentals" },
    { city: "Cartagena", type: "Villa rentals" },
    { city: "Milan", type: "Condo rentals" },
    { city: "Pocono Mountains", type: "Monthly Rentals" },
    { city: "Sacramento", type: "Apartment rentals" },
    { city: "Jersey City", type: "House rentals" },
    { city: "Broken Bow", type: "Cottage rentals" },
    { city: "Osaka", type: "House rentals" },
    { city: "Sarasota", type: "House rentals" },
  ];

  return (
    <main className="page-ListingDetail">
      <section className="page-ListingDetail__header" data-section="header">
        <Navigation variant="compact" hasNotifications={false} />
      </section>

      <section className="page-ListingDetail__title-actions" data-section="title-actions">
        <Text as="h1" variant="title">Kalani's guesthouse TAHAA</Text>
        <Button variant="tertiary" size="s">공유하기</Button>
        <Button variant="tertiary" size="s">저장</Button>
      </section>

      <section className="page-ListingDetail__gallery" data-section="gallery">
        <Button variant="tertiary" size="s">사진 모두 보기</Button>
      </section>

      <section className="page-ListingDetail__listing-info" data-section="listing-info">
        <Text variant="body">Entire home in Gangneung-si, South Korea</Text>
        <Text variant="body">4 guests · 2 bedrooms · 2 beds · 2 bathrooms</Text>
        <Card variant="default" favorite={false}>
          <Text variant="body">Guest favourite</Text>
          <Text variant="body">4.98 · 487 Reviews</Text>
        </Card>
        <Text variant="body">Top 10% of homes</Text>
        <Text variant="body">Near Anmok Beach</Text>
        <Text variant="body">Roomy home with a full kitchen</Text>
        <Text variant="body">Guests praise the cleanliness</Text>
        <Text variant="body">Hosted by 준구</Text>
        <Text variant="body-sm">Superhost · 6 years hosting</Text>
        <Button variant="tertiary" size="s">Learn more about summaries</Button>
        <Button variant="tertiary" size="s">Show original</Button>
        <Text variant="body">Welcome to our cozy guesthouse in Gangneung! This entire home is perfect for families or groups looking for a comfortable stay near the beach.</Text>
        <Button variant="tertiary" size="s">Show more</Button>
      </section>

      <section className="page-ListingDetail__bedrooms" data-section="bedrooms">
        <Text as="h2" variant="title">Where you'll sleep</Text>
        <Card variant="default" favorite={false}>
          <Text variant="body">Bedroom 1</Text>
          <Text variant="body-sm">1 queen bed</Text>
        </Card>
        <Card variant="default" favorite={false}>
          <Text variant="body">Bedroom 2</Text>
          <Text variant="body-sm">1 queen bed</Text>
        </Card>
      </section>

      <section className="page-ListingDetail__booking" data-section="booking">
        <Card variant="booking">
          <Text variant="body-sm" tone="secondary">$500</Text>
          <Text variant="title">$440 night</Text>
          <Text variant="body-sm">★ 4.99 · 337 reviews</Text>
          <Text variant="body-sm">CHECK-IN</Text>
          <Text variant="body">2/6/2023</Text>
          <Text variant="body-sm">CHECKOUT</Text>
          <Text variant="body">2/11/2023</Text>
          <Text variant="body-sm">GUESTS</Text>
          <Text variant="body">1 guest</Text>
          <Button variant="primary" size="l" onClick={handleReserve}>Reserve</Button>
          <Text variant="body-sm" tone="secondary">You won't be charged yet</Text>
          <Text variant="body">$500 x 5 nights        $2,500</Text>
          <Text variant="body">Long stay discount        -$300</Text>
          <Text variant="body">Cleaning fee        $200</Text>
          <Text variant="body">Service fee        $0</Text>
          <Text variant="body">Total before taxes        $2,400</Text>
          <Button variant="tertiary" size="s">리스팅 신고하기</Button>
        </Card>
      </section>

      <section className="page-ListingDetail__inspiration" data-section="inspiration">
        <Text as="h2" variant="title">Inspiration for future getaways</Text>
        <Tabs
          items={[
            { id: "popular", label: "Popular", content: null },
            { id: "arts-culture", label: "Arts & culture", content: null },
            { id: "beach", label: "Beach", content: null },
            { id: "mountains", label: "Mountains", content: null },
            { id: "outdoors", label: "Outdoors", content: null },
            { id: "things-to-do", label: "Things to do", content: null },
            { id: "travel-tips", label: "Travel tips & inspiration", content: null },
            { id: "airbnb-friendly", label: "Airbnb-friendly apartments", content: null },
          ]}
          defaultTab="popular"
          onTabChange={handleInspirationTabChange}
        />
        <div className="page-ListingDetail__dest-grid">
          {destinations.map((dest, i) => (
            <Card key={`dest-${i}`} variant="default" favorite={false}>
              <Text variant="body">{dest.city}</Text>
              <Text variant="body-sm">{dest.type}</Text>
            </Card>
          ))}
        </div>
        <Button variant="tertiary" size="s">Show more</Button>
      </section>

      <footer className="page-ListingDetail__footer" data-section="footer">
        <div className="page-ListingDetail__footer-columns">
          <div className="page-ListingDetail__footer-col">
            <Text variant="body">Support</Text>
            <Text variant="body-sm">Help Center</Text>
            <Text variant="body-sm">Get help with a safety issue</Text>
            <Text variant="body-sm">AirCover</Text>
            <Text variant="body-sm">Travel insurance</Text>
            <Text variant="body-sm">Anti-discrimination</Text>
            <Text variant="body-sm">Disability support</Text>
            <Text variant="body-sm">Cancellation options</Text>
            <Text variant="body-sm">Report neighborhood concern</Text>
          </div>
          <div className="page-ListingDetail__footer-col">
            <Text variant="body">Hosting</Text>
            <Text variant="body-sm">Airbnb your home</Text>
            <Text variant="body-sm">Airbnb your hotel</Text>
            <Text variant="body-sm">Airbnb your experience</Text>
            <Text variant="body-sm">Airbnb your service</Text>
            <Text variant="body-sm">AirCover for Hosts</Text>
            <Text variant="body-sm">Earnings Protection</Text>
            <Text variant="body-sm">Hosting resources</Text>
            <Text variant="body-sm">Community Center</Text>
            <Text variant="body-sm">Hosting responsibly</Text>
            <Text variant="body-sm">Airbnb-friendly apartments</Text>
            <Text variant="body-sm">Join a free hosting class</Text>
            <Text variant="body-sm">Find a co-host</Text>
            <Text variant="body-sm">Refer a host</Text>
          </div>
          <div className="page-ListingDetail__footer-col">
            <Text variant="body">Airbnb</Text>
            <Text variant="body-sm">2026 Summer Release</Text>
            <Text variant="body-sm">Newsroom</Text>
            <Text variant="body-sm">Careers</Text>
            <Text variant="body-sm">Investors</Text>
            <Text variant="body-sm">Gift cards</Text>
            <Text variant="body-sm">Airbnb.org emergency stays</Text>
          </div>
        </div>
        <div className="page-ListingDetail__footer-bottom">
          <Text variant="body-sm">© 2026 Airbnb, Inc. · Privacy · Terms · Your Privacy Choices</Text>
          <Text variant="body-sm">English (US)  ₩ KRW</Text>
        </div>
      </footer>
    </main>
  );
}
