import { newSpecPage } from '@stencil/core/testing';
import { MyComponent } from './my-component';

describe('my-component', () => {
  it('renders the greeting without a name', async () => {
    const page = await newSpecPage({
      components: [MyComponent],
      html: '<my-component></my-component>',
    });
    expect(page.root?.shadowRoot?.querySelector('p')?.textContent).toBe(
      "Hello, Stencil! I'm ",
    );
  });

  it('renders the full name from the attributes', async () => {
    const page = await newSpecPage({
      components: [MyComponent],
      html: '<my-component first="James" middle="Earl" last="Quincy"></my-component>',
    });
    expect(page.root?.shadowRoot?.querySelector('p')?.textContent).toBe(
      "Hello, Stencil! I'm James Earl Quincy",
    );
  });

  it('re-renders when a property changes', async () => {
    const page = await newSpecPage({
      components: [MyComponent],
      html: '<my-component first="James"></my-component>',
    });
    page.root!.last = 'Quincy';
    await page.waitForChanges();
    expect(page.root?.shadowRoot?.querySelector('p')?.textContent).toBe(
      "Hello, Stencil! I'm James Quincy",
    );
  });
});
