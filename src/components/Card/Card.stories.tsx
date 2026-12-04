import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, within } from "@storybook/test";
import { Card } from "./Card";

const FIGMA_URL =
  "https://www.figma.com/design/Gk7qj7N2Z6udi4cayuraA0/Hassan-Yin-Mei_Assignent2_Airbnb-UI-Kit?node-id=232-1780";

const meta = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "Airbnb card — displays listing info, booking details, or price breakdowns." } },
  },
  args: { onFavorite: fn(), onClose: fn() },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Standard listing: image + heart + dots + heading + subtitle + dates + price */
export const StandardListing: Story = {
  args: {
    imageSrc: "",
    favorite: true,
    pagination: 5,
    heading: "Groveland, California",
    subtitle: (
      <>
        Yosemite National Park
        <br />
        Oct 23 – 28
        <br />
        <strong>$289</strong> night
      </>
    ),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-card")).toBeInTheDocument();
  },
};

/** Superhost listing: badge + heart + rating + description + strikethrough price */
export const SuperhostListing: Story = {
  args: {
    imageSrc: "",
    badge: "superhost",
    favorite: true,
    pagination: 5,
    heading: "Private room in San Francisco",
    rating: { value: 4.91, count: 484 },
    subtitle: (
      <>
        Private Room & Balcony-Connected...
        <br />
        1 queen bed
        <br />
        Oct 23 – 28
        <br />
        <span style={{ textDecoration: "line-through", color: "#717171", marginRight: 8 }}>$289</span>
        <strong>$289</strong> night · $120 total
      </>
    ),
  },
};

/** Compact card with close button */
export const CompactWithClose: Story = {
  args: {
    imageSrc: "",
    badge: "close",
    favorite: true,
    pagination: 5,
    heading: "Groveland, California",
    rating: { value: 4.91 },
    subtitle: (
      <>
        <strong>$289</strong> night · Apr 17–22
      </>
    ),
  },
};

/** Minimal room card */
export const MinimalRoom: Story = {
  args: {
    imageSrc: "",
    heading: "Bedroom 2",
    subtitle: "2 single beds",
  },
};

/** Booking card with price table and Reserve button */
export const BookingCard: Story = {
  args: {
    variant: "booking",
    children: (
      <>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 16 }}>
          <div>
            <span style={{ textDecoration: "line-through", color: "#717171", marginRight: 8 }}>$500</span>
            <span style={{ fontSize: 20, fontWeight: 600 }}>$440</span>
            <span> night</span>
          </div>
          <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0l2.47 4.94L16 5.76l-4 3.82.94 5.42L8 12.27 3.06 15l.94-5.42-4-3.82 5.53-.82z" /></svg>
            4.99 · 337 reviews
          </span>
        </div>
        <div className="ds-card__date-table">
          <div className="ds-card__date-cell">
            <div className="ds-card__date-label">Check-in</div>
            <div className="ds-card__date-value">2/6/2023</div>
          </div>
          <div className="ds-card__date-cell">
            <div className="ds-card__date-label">Checkout</div>
            <div className="ds-card__date-value">2/11/2023</div>
          </div>
          <div className="ds-card__date-cell" style={{ gridColumn: "1 / -1", borderBottom: "none" }}>
            <div className="ds-card__date-label">Guests</div>
            <div className="ds-card__date-value">1 guest</div>
          </div>
        </div>
      </>
    ),
    footer: (
      <>
        <button
          type="button"
          style={{
            width: "100%",
            padding: "12px 24px",
            background: "#FF385C",
            color: "#fff",
            border: "none",
            borderRadius: 8,
            fontSize: 16,
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Reserve
        </button>
        <p style={{ textAlign: "center", fontSize: 14, color: "#717171", margin: "8px 0 0" }}>You won't be charged yet</p>
        <div className="ds-card__price-row">
          <span className="ds-card__price-label">500 x 5 nights</span>
          <span>$2,500</span>
        </div>
        <div className="ds-card__price-row">
          <span className="ds-card__price-label">Long stay discount</span>
          <span className="ds-card__price-value--discount">−$300</span>
        </div>
        <div className="ds-card__price-row">
          <span className="ds-card__price-label">Cleaning fee</span>
          <span>$200</span>
        </div>
        <div className="ds-card__price-row">
          <span className="ds-card__price-label">Service fee</span>
          <span>$0</span>
        </div>
        <div className="ds-card__price-row">
          <span>Total before taxes</span>
          <span>$2,400</span>
        </div>
      </>
    ),
  },
};

/** Price details card with small image */
export const PriceDetails: Story = {
  args: {
    variant: "horizontal",
    imageSrc: "",
    heading: (
      <>
        <span style={{ fontSize: 12, color: "#717171" }}>Entire cabin</span>
        <br />
        Glacier Pines Cabin (New Hot Tub Installed!)
      </>
    ),
    rating: { value: 4.66, count: 110 },
    children: (
      <>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 8 }}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0l2.47 4.94L16 5.76l-4 3.82.94 5.42L8 12.27 3.06 15l.94-5.42-4-3.82 5.53-.82z" /></svg>
          4.66 (110 reviews) · <span>Superhost</span>
        </div>
        <hr style={{ border: "none", borderTop: "1px solid #DDDDDD", margin: "12px 0" }} />
        <p style={{ fontSize: 14, color: "#222222", margin: 0 }}>
          Your booking is protected by <strong style={{ color: "#FF385C" }}>aircover</strong>
        </p>
      </>
    ),
    footer: (
      <>
        <h4 style={{ fontSize: 22, fontWeight: 600, margin: "0 0 12px" }}>Price details</h4>
        <div className="ds-card__price-row">
          <span className="ds-card__price-label">500 x 5 nights</span>
          <span>$2,500</span>
        </div>
        <div className="ds-card__price-row">
          <span className="ds-card__price-label">Long stay discount</span>
          <span>$2,500</span>
        </div>
        <div className="ds-card__price-row">
          <span className="ds-card__price-label">Cleaning fee</span>
          <span>$200</span>
        </div>
        <div className="ds-card__price-row">
          <span className="ds-card__price-label">Service fee</span>
          <span>$0</span>
        </div>
        <div className="ds-card__price-row">
          <span>Total (USD)</span>
          <span>$2,400</span>
        </div>
      </>
    ),
  },
};

/** All 6 variants side by side */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 24, maxWidth: 1200 }}>
      <div>
        <p style={{ fontSize: 12, color: "#717171", marginBottom: 8 }}>Standard Listing</p>
        <Card {...args} imageSrc="" favorite pagination={5} heading="Groveland, California" subtitle={<>Yosemite National Park<br />Oct 23 – 28<br /><strong>$289</strong> night</>} />
      </div>
      <div>
        <p style={{ fontSize: 12, color: "#717171", marginBottom: 8 }}>Superhost Listing</p>
        <Card {...args} imageSrc="" badge="superhost" favorite pagination={5} heading="Private room in San Francisco" rating={{ value: 4.91, count: 484 }} subtitle={<>Private Room & Balcony<br />1 queen bed · Oct 23 – 28</>} />
      </div>
      <div>
        <p style={{ fontSize: 12, color: "#717171", marginBottom: 8 }}>Compact with Close</p>
        <Card {...args} imageSrc="" badge="close" favorite pagination={5} heading="Groveland, California" rating={{ value: 4.91 }} subtitle={<><strong>$289</strong> night · Apr 17–22</>} />
      </div>
      <div>
        <p style={{ fontSize: 12, color: "#717171", marginBottom: 8 }}>Minimal Room</p>
        <Card {...args} imageSrc="" heading="Bedroom 2" subtitle="2 single beds" />
      </div>
    </div>
  ),
};
