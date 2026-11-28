import Icon from "@/components/icon/icon";
import { getTranslations } from "next-intl/server";
import "./documents.scss";

type Document = {
  title: string;
  url: string;
};

export type DocumentGroupType = {
  title: string;
  iconName: string;
  accentColor: string;
  documents: Document[];
};

export default async function Documents({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = (await params).locale;
  const t = await getTranslations({ locale });
  const data = t.raw("documents") as DocumentGroupType[];

  return (
    <div className="documents-container" data-search-key="dokumenta">
      <div className="document-group-wrapper">
        {data.map(({ accentColor, documents, iconName, title }) => (
          <div className="document-group-container" key={title}>
            <div
              className="group-header"
              style={{
                backgroundColor: accentColor,
              }}
            >
              <h2 className="group-title">{title}</h2>
              <Icon name={iconName} className="icon" />
            </div>
            <div className="documents-list">
              {documents.map((document) => (
                <a
                  href={document.url}
                  target="_blank"
                  key={document.title}
                  className="document-link"
                >
                  <p>{document.title}</p>
                  <Icon name="download" className="download" />
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
