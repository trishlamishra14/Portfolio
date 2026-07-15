export default function CaseStudy() {
  return (
    <div className="case-study">
      <div className="case-grid">
        <div>
          <div className="case-tag">SPOTLIGHT · PRODUCTION @ BEON</div>
          <h3>
            How a LangChain agent cut clinical referral data entry by{' '}
            <span className="grad">~70%.</span>
          </h3>
          <p>
            <strong>The problem:</strong> US healthcare ops teams burn 2–3
            FTE-days per week routing inbound referral packets — opening
            faxes, classifying document types, copying patient and provider
            info into the EMR, and forwarding to the right intake queue.
            Errors cascade into delayed care and lost revenue.
          </p>
          <p>
            <strong>My solution:</strong> A FastAPI-served LangChain agent
            that ingests fax, email, and portal sources, runs a hybrid
            Tesseract + OpenCV + GPT-4o pipeline to extract FHIR-compatible
            structured entities, and uses function-calling + retrieval to
            route each packet. Confidence scoring sends low-confidence cases
            to a human-in-the-loop UI built in Angular + .NET.
          </p>
          <p>
            <strong>Live outcome:</strong> &gt;95% routing accuracy in
            production, ~70% less manual data entry for the operations team,
            and three previously-siloed document sources unified into one
            queue. End-to-end ownership — from prompt design and agent
            orchestration to deployment, idempotent retries, and observability.
          </p>
        </div>
        <div>
          <table className="impact-table">
            <thead>
              <tr>
                <th>Metric</th>
                <th>Manual workflow</th>
                <th>With the agent</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Data entry effort</td>
                <td className="before">2–3 FTE-days / wk</td>
                <td className="after">~70% reduced</td>
              </tr>
              <tr>
                <td>Routing accuracy</td>
                <td className="before">human, variable</td>
                <td className="after">&gt;95%</td>
              </tr>
              <tr>
                <td>Document sources</td>
                <td className="before">3 siloed inboxes</td>
                <td className="after">1 unified queue</td>
              </tr>
              <tr>
                <td>Output format</td>
                <td className="before">free-text in EMR</td>
                <td className="after">FHIR-compatible</td>
              </tr>
            </tbody>
          </table>
          <div className="case-footnote">
            Stack · Python · FastAPI · LangChain · GPT-4o · Tesseract · OpenCV · FHIR · PostgreSQL
          </div>
        </div>
      </div>
    </div>
  );
}
