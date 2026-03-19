import React, { Suspense, useEffect, useState } from "react";
import { Button, Card, Row, Form } from "react-bootstrap";
import { NAVIGATION_PATH } from "@/constants";
import { Client } from "@/types/api/Client";
import DataTable, { DataTableType } from "@/components/DataTable";
import { ActionItemType, CrudActions } from "@/components/CrudActions";
import { Link, useNavigate } from "react-router-dom";
import { mountRoute } from "@/utils/mountRoute";
import Loader from "@/components/Loader";
import ClientService from "@/services/ClientService";
import classNames from "classnames";

const ClientListing = () => {
    const navigate = useNavigate();
    const [date, setDate] = useState<Date>();
    const [document, setDocument] = useState("");

    const btnSearch = () => {
        setDate(new Date());
    };

    const btnClear = () => { 
        setDocument(""); 
        setDate(new Date());
    };

    useEffect(() => {
        setDate(new Date());
    }, []);

    return <>
        <Row style={{ justifyContent: "end", margin: "10px 0" }}>
            <Link to={NAVIGATION_PATH.CLIENTS.CREATE.ABSOLUTE}>
                <Button style={{ maxWidth: "fit-content", float: "right" }}>Adicionar</Button>
            </Link>
        </Row>
        <Card >
            <Card.Header style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap'
            }}>
                <Card.Title style={{ marginBottom: 0 }}>Clientes</Card.Title>

                <div style={{ display: 'flex', gap: '10px' }}>
                    <Form.Control
                        type="text"
                        placeholder="Número de documento..."
                        value={document}
                        onChange={(e) => setDocument(e.target.value)}
                        style={{ width: '200px' }}
                    />
                    <Button variant="primary" onClick={btnSearch}>Buscar</Button>
                    <Button variant="secondary" onClick={btnClear}>Limpar</Button>
                </div>
            </Card.Header>

            <Suspense fallback={<><Loader /><br /><br /></>}>
                <DataTable<Client, any>
                    thin
                    columns={[

                        { Header: "Nome", accessor: "firstName" },
                        { Header: "Sobrenome", accessor: "lastName" },
                        {
                            Header: "Data de nascimento",
                            accessor: "birthDate",
                            Cell: ({ value }: { value: string }) => {
                                if (!value) return "";
                                const [year, month, day] = value.split("T")[0].split("-");
                                return `${day}/${month}/${year}`;
                            }
                        },
                        { Header: "Email", accessor: "email" },
                        { Header: "Telefone", accessor: "phoneNumber" },
                        { Header: "Documento", accessor: "documentNumber" },
                        {
                            Header: "Ações",
                            accessor: "id",
                            Cell: ({ row }) => {
                                return (
                                <button 
                                    className="btn btn-primary"
                                    onClick={() => navigate(`/clientes/editar/${row.original.id}`)}>
                                    Editar
                                </button>
                                );
                            }
                        }
                    ]}
                    query={async () => {
                        return await ClientService.getAll(document);
                    }}
                    fetchButton={false}
                    cleanButton={false}
                    filters={[]}
                    queryName={["client", "listing", document, date]}
                />
            </Suspense>
        </Card >
    </>
}

export default ClientListing;