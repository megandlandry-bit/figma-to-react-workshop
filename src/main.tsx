import "@fontsource-variable/inter";
import { Card, Footer, FormBox, Hero, ReviewCard } from "compositions";
import { IconCheck, IconHeart, IconMenu, IconSliders } from "icons";
import { Flex, FlexItem, Section } from "layout";
import {
  Accordion, AccordionItem, Button, ButtonGroup, Form, IconButton, Image,
  Input, InputField, Logo, Menu, MenuItem, MenuPopover, MenuTrigger, PaginationPrevious, Search,
  SelectField, SelectItem, Tag, TagToggle, TagToggleGroup, TagToggleList,
  Text, TextContentHeading, TextContentTitle, TextHeading, TextPrice,
} from "primitives";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import reviewer from "./assets/reviewer.png";
import { bookRoute, books, type Book } from "./books";
import "../vendor/sds/src/index.css";
import "./prototype.css";

const homeRoute = "#/";
const accountRoute = "#/account";

function DisplayOnly({ children }: { children: ReactNode }) {
  return <div className="display-only" ref={node => node?.setAttribute("inert", "")}>{children}</div>;
}

function PrototypeHeader({ isProduct }: { isProduct: boolean }) {
  return (
    <Section elementType="header" className="prototype-header" variant="stroke" padding="600">
      <Flex container alignPrimary="space-between" alignSecondary="center">
        <DisplayOnly><Logo /></DisplayOnly>
        <MenuTrigger>
          <IconButton aria-label="Open navigation menu" variant="subtle"><IconMenu size="40" /></IconButton>
          <MenuPopover className={isProduct ? "prototype-menu-overlay product-menu-overlay" : "prototype-menu-overlay"} placement="bottom right" offset={27} containerPadding={0} shouldFlip={false}>
            <Menu className="prototype-menu">
              <MenuItem href={homeRoute}>Books</MenuItem>
              <MenuItem href={accountRoute}>Your account</MenuItem>
            </Menu>
          </MenuPopover>
        </MenuTrigger>
      </Flex>
    </Section>
  );
}

function CatalogControls() {
  return (
    <DisplayOnly>
      <Flex direction="column" gap="600" alignSecondary="stretch">
        <Flex gap="600" alignSecondary="center" className="catalog-search">
          <IconButton className="catalog-filter" aria-label="Filter" variant="primary"><IconSliders size="20" /></IconButton>
          <Search placeholder="Search" />
        </Flex>
        <TagToggleGroup aria-label="Catalog filters" selectionMode="multiple" selectedKeys={["New"]}>
          <TagToggleList>
            <TagToggle id="New" iconStart={<IconCheck />}>New</TagToggle>
            {["Price ascending", "Price descending", "Rating"].map(label => (
              <TagToggle key={label} id={label}>{label}</TagToggle>
            ))}
          </TagToggleList>
        </TagToggleGroup>
      </Flex>
    </DisplayOnly>
  );
}

function Home() {
  return (
    <>
      <Hero variant="subtle" className="home-hero" padding="1600">
        <TextContentTitle align="center" title="Books" />
      </Hero>
      <Section className="home-cards" padding="600">
        <Flex container gap="600" direction="column" alignSecondary="stretch">
          <CatalogControls />
          <Flex wrap type="third" gap="600">
            {books.map(book => (
              <Card key={book.slug} padding="600" direction="vertical" variant="stroke"
                asset={<Image src={book.cover} alt={book.alt} aspectRatio="1-1" size="small" className={book.slug} />}
              >
                <Flex direction="column" gap="200">
                  <TextHeading>{book.title}</TextHeading>
                  <Text className="secondary-copy">{book.description}</Text>
                </Flex>
                <ButtonGroup>
                  <Button href={bookRoute(book)} aria-label={`Learn more about ${book.title}`} variant="primary">Learn more</Button>
                </ButtonGroup>
              </Card>
            ))}
          </Flex>
        </Flex>
      </Section>
    </>
  );
}

function Product({ book }: { book: Book }) {
  const hasCoverInteraction = book.slug === "crossing-the-pacific";
  const coverSelect = (
    <SelectField label="Type of cover" defaultSelectedKey={book.binding}>
      <SelectItem id={book.binding}>{book.binding}</SelectItem>
      {hasCoverInteraction && ["Option 2", "Option 3", "Option 4", "Option 5"].map(option => (
        <SelectItem key={option} id={option}>{option}</SelectItem>
      ))}
    </SelectField>
  );

  return (
    <>
      <div className="product-back">
        <PaginationPrevious href={homeRoute}>Back</PaginationPrevious>
      </div>
      <Section className="product-details" padding="600">
        <Flex container type="half" wrap gap="600">
          <div className="product-photo">
            <Image src={book.detailImage} alt={book.alt} size="fill" aspectRatio="1-1" variant="default" className={book.slug} />
            <DisplayOnly>
              <IconButton className="favorite" aria-label="Favorite this book"><IconHeart /></IconButton>
            </DisplayOnly>
          </div>
          <FlexItem size="half">
            <Flex direction="column" gap="600" alignSecondary="stretch">
              <Flex direction="column" gap="400" alignSecondary="stretch">
                <TextHeading elementType="h1">{book.title}</TextHeading>
                <Flex direction="column" gap="300" alignSecondary="start">
                  <Tag variant="secondary" scheme="positive">Lowest price</Tag>
                  <TextPrice currency="$" price={book.price} />
                </Flex>
                <Text className="secondary-copy">{book.description}</Text>
              </Flex>
              <Flex direction="column" gap="400" alignSecondary="stretch">
                {hasCoverInteraction ? coverSelect : <DisplayOnly>{coverSelect}</DisplayOnly>}
                <DisplayOnly>
                  <SelectField label="Would you like it signed?" defaultSelectedKey="No, thanks">
                    <SelectItem id="No, thanks">No, thanks</SelectItem>
                  </SelectField>
                </DisplayOnly>
              </Flex>
              <DisplayOnly><Button className="purchase-button" variant="primary">Buy for $50</Button></DisplayOnly>
              <DisplayOnly>
                <Accordion defaultExpandedKeys={["full-description"]}>
                  <AccordionItem id="full-description" title="Full description">{book.excerpt}</AccordionItem>
                </Accordion>
              </DisplayOnly>
            </Flex>
          </FlexItem>
        </Flex>
      </Section>
      <Section className="product-reviews" padding="600">
        <Flex container gap="600" direction="column" alignSecondary="stretch">
          <TextHeading>Latest reviews</TextHeading>
          <FlexItem>
            <Flex wrap type="third" gap="600">
              {Array.from({ length: 3 }, (_, index) => (
                <ReviewCard key={index} stars={5} src={reviewer} title="Review title" body="Review body" date="Date" name="Reviewer name" />
              ))}
            </Flex>
          </FlexItem>
        </Flex>
      </Section>
      <Section className="product-newsletter" padding="600">
        <Flex container gap="600" direction="column" alignPrimary="center" alignSecondary="center" type="third">
          <TextContentHeading heading="Follow the latest trends" subheading="With our daily newsletter" />
          <DisplayOnly>
            <Form singleLine>
              <Input type="email" aria-label="Email address" defaultValue="you@example.com" />
              <Button variant="primary">Submit</Button>
            </Form>
          </DisplayOnly>
        </Flex>
      </Section>
    </>
  );
}

function Account() {
  return (
    <Hero variant="subtle" className="account-hero" flexProps={{ gap: "800" }}>
      <TextContentTitle align="center" title="Account" subtitle="Your info" />
      <DisplayOnly>
        <FormBox>
          <InputField label="First name" placeholder="Alex" />
          <InputField label="Last name" placeholder="Example" />
          <InputField label="Email" placeholder="alex@example.com" type="email" />
          <ButtonGroup align="justify">
            <Button className="account-edit" variant="neutral">Edit</Button>
            <Button variant="primary">Save</Button>
          </ButtonGroup>
        </FormBox>
      </DisplayOnly>
    </Hero>
  );
}

function App() {
  const [route, setRoute] = useState(window.location.hash);
  const main = useRef<HTMLElement>(null);
  const initialRoute = useRef(true);
  const book = books.find(item => bookRoute(item) === route);
  const isAccount = route === accountRoute;

  useEffect(() => {
    function updateRoute() { setRoute(window.location.hash); }
    window.addEventListener("hashchange", updateRoute);
    return () => window.removeEventListener("hashchange", updateRoute);
  }, []);

  useEffect(() => {
    document.title = `${book?.title ?? (isAccount ? "Account" : "Books")} | SDS Prototype`;
    if (initialRoute.current) {
      initialRoute.current = false;
      return;
    }
    window.scrollTo(0, 0);
    main.current?.focus({ preventScroll: true });
  }, [book, isAccount]);

  return (
    <>
      <PrototypeHeader isProduct={!!book} />
      <main ref={main} tabIndex={-1}>
        {book ? <Product key={book.slug} book={book} /> : isAccount ? <Account /> : <Home />}
      </main>
      <DisplayOnly>
        <Footer className="prototype-footer" appearance="subtle" showSocialIcons paddingTop="600" paddingBottom="600" />
      </DisplayOnly>
    </>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
