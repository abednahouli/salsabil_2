import { test, expect } from '@playwright/test'

test.describe('Reservation Flow', () => {
  test('should create a reservation successfully', async ({ page }) => {
    await page.goto('/')

    // Wait for the page to load
    await page.waitForLoadState('networkidle')

    // Click on the reservation button
    await page.click('text=Make a Reservation')

    // Fill out the reservation form
    await page.fill('[data-testid="customer-name"]', 'John Doe')
    await page.fill('[data-testid="customer-email"]', 'john@example.com')
    await page.fill('[data-testid="customer-phone"]', '+49123456789')
    
    // Select party size
    await page.click('[data-testid="party-size"]')
    await page.click('text=2 people')
    
    // Select date (tomorrow)
    await page.click('[data-testid="date"]')
    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    const tomorrowStr = tomorrow.toISOString().split('T')[0]
    await page.fill('[data-testid="date"]', tomorrowStr)
    
    // Wait for time slots to load
    await page.waitForSelector('[data-testid="time"]')
    await page.click('[data-testid="time"]')
    
    // Select first available time slot
    const timeOptions = await page.locator('[data-testid="time-option"]').all()
    if (timeOptions.length > 0) {
      await timeOptions[0].click()
    }
    
    // Add special requests
    await page.fill('[data-testid="special-requests"]', 'Window table preferred')
    
    // Check consent checkbox
    await page.check('[data-testid="consent"]')
    
    // Submit the form
    await page.click('[data-testid="submit-reservation"]')
    
    // Wait for success message
    await expect(page.locator('text=Reservation Submitted!')).toBeVisible()
  })

  test('should show validation errors for invalid input', async ({ page }) => {
    await page.goto('/')

    // Click on the reservation button
    await page.click('text=Make a Reservation')

    // Try to submit without filling required fields
    await page.click('[data-testid="submit-reservation"]')

    // Check for validation errors
    await expect(page.locator('text=Name must be at least 2 characters')).toBeVisible()
    await expect(page.locator('text=Invalid email address')).toBeVisible()
  })
})

