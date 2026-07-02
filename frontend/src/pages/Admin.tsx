import { useState, useEffect } from "react";
import { getTenants, generateCredential, rotateCredential, revokeCredential } from "../api/admin";
import type { Tenant } from "../types/tenant";

function Admin() {
  const [tenants, setTenants] = useState<Tenant[]>([]);
  const [selectedTenantId, setSelectedTenantId] = useState<string>("");

  const selectedTenant = tenants.find(
    (tenant) => tenant.id === selectedTenantId
  );

  const loadTenants = async () => {
    const data = await getTenants();

    setTenants(data);

    if (data.length === 0) {
      setSelectedTenantId("");
      return;
    }

    setSelectedTenantId((previousId) => {
      if (!previousId) return data[0].id;

      const exists = data.some(
        (tenant) => tenant.id === previousId
      );

      return exists ? previousId : data[0].id;
    });
  };

  useEffect(() => {
    loadTenants();
  }, []);

  const handleGenerate = async () => {
    if (!selectedTenant) return;

    const response = await generateCredential(selectedTenant.id);

    alert(`New API Key\n\n${response.apiKey}`);

    await loadTenants();
  };

  const handleRotate = async (id: string) => {
    const response = await rotateCredential(id);

    alert(`New API Key\n\n${response.apiKey}`);

    await loadTenants();
  };

  const handleRevoke = async (id: string) => {
    await revokeCredential(id);

    await loadTenants();
  };

  return (
    <div
      style={{
        padding: 40,
        maxWidth: 1000,
        margin: "0 auto",
      }}
    >
      <h1 style={{ textAlign: "center" }}>
        DocFlow Admin
      </h1>

      <div
        style={{
          marginBottom: 30,
          textAlign: "center",
        }}
      >
        <select
          value={selectedTenantId}
          onChange={(e) =>
            setSelectedTenantId(e.target.value)
          }
        >
          {tenants.map((tenant) => (
            <option
              key={tenant.id}
              value={tenant.id}
            >
              {tenant.name}
            </option>
          ))}
        </select>
      </div>

      {selectedTenant && (
        <>
          <hr />

          <h2>Subscription</h2>

          <p>
            <strong>Usage:</strong>{" "}
            {selectedTenant.subscription.documentsUsed} /{" "}
            {selectedTenant.subscription.documentLimit}
          </p>

          <p>
            <strong>Expires:</strong>{" "}
            {new Date(
              selectedTenant.subscription.expiresAt
            ).toLocaleDateString()}
          </p>

          <button onClick={handleGenerate}>
            Generate API Key
          </button>

          <hr />

          <h2>Credentials</h2>

          <table
            border={1}
            cellPadding={10}
            style={{
              width: "100%",
              borderCollapse: "collapse",
            }}
          >
            <thead>
              <tr>
                <th>API Key Prefix</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {selectedTenant.apiCredentials.map(
                (credential) => (
                  <tr key={credential.id}>
                    <td>{credential.keyPrefix}</td>

                    <td>{credential.status}</td>

                    <td>
                      <button
                        onClick={() =>
                          handleRotate(credential.id)
                        }
                        style={{
                          marginRight: 10,
                        }}
                      >
                        Rotate
                      </button>

                      <button
                        onClick={() =>
                          handleRevoke(credential.id)
                        }
                      >
                        Revoke
                      </button>
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}

export default Admin;
