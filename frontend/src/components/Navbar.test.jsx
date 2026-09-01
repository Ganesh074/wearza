import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import { describe, it, expect, vi, beforeEach } from "vitest";
import Navbar from "./Navbar.jsx";
import { AuthProvider } from "../context/AuthContext.jsx";
import { CartProvider } from "../context/CartContext.jsx";
import { WishlistProvider } from "../context/WishlistContext.jsx";

function LocationDisplay() {
  const location = useLocation();
  return <div data-testid="location">{location.pathname + location.search}</div>;
}

describe("Navbar", () => {
  beforeEach(() => {
    window.scrollTo = vi.fn();
    localStorage.clear();
  });

  it("scrolls to the top and routes to the selected home or category link", () => {
    render(
      <AuthProvider>
        <CartProvider>
          <WishlistProvider>
            <MemoryRouter initialEntries={["/?category=Blazers"]}>
              <Routes>
                <Route path="*" element={<>
                  <LocationDisplay />
                  <Navbar />
                </>} />
              </Routes>
            </MemoryRouter>
          </WishlistProvider>
        </CartProvider>
      </AuthProvider>
    );

    fireEvent.click(screen.getAllByRole("link", { name: "Home" })[0]);
    expect(screen.getByTestId("location").textContent).toBe("/");
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "smooth" });

    fireEvent.click(screen.getAllByRole("link", { name: "Shirts" })[0]);
    expect(screen.getByTestId("location").textContent).toBe("/?category=Shirts");
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "smooth" });
  });
});
