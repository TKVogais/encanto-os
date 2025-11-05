import DatePicker from "@/components/form/date-picker";
import Input from "@/components/form/input/InputField";
import Label from "@/components/form/Label";
import InputDropdown from "@/components/ui/dropdown/InputDropdown";
import { useBank } from "@/context/context.banks";
import { usePerson } from "@/context/context.person";
import { estadosBrasil } from "@/lib/estados";
import { useEffect } from "react";

export const ContentModalPessoas = () => {

    const { states: statesPerson, libs: libsPerson } = usePerson()
    const { libs: libsBanks } = useBank()


    useEffect(() => {
        const loadBancos = async () => {
            libsBanks.loadBancos(false)
        }

        loadBancos()
    }, [])

    const filterInput = (
        value: string,
        type: "number" | "char" | "alphanumeric"
    ): string => {
        if (!value) return ""; // permite limpar o campo

        const regexMap: Record<string, RegExp> = {
            number: /[^0-9]/g,          // remove tudo que não for número
            char: /[^a-zA-ZÀ-ÿ\s]/g,    // remove tudo que não for letra + acentos + espaço
            alphanumeric: /[^a-zA-Z0-9À-ÿ\s]/g, // remove tudo que não for alfanumérico
        };

        const regex = regexMap[type];
        if (!regex) return value;

        return value.replace(regex, ""); // remove os caracteres não permitidos
    };

    return (
        <>
            <div>
                <Label>Nome</Label>
                <Input
                    name="title"
                    type="text"
                    value={statesPerson.person.name}
                    onChange={(e) => libsPerson.updatePerson("name", e.target.value)}
                />
            </div>
            <div>
                <Label>Sobrenome</Label>
                <Input
                    name="title"
                    type="text"
                    value={statesPerson.person.sobrenome}
                    onChange={(e) => libsPerson.updatePerson("sobrenome", e.target.value)}
                />
            </div>
            <div>
                <Label>CPF/CNPJ</Label>
                <Input
                    name="title"
                    type="text"
                    value={statesPerson.person.cpfcnpj}
                    onChange={(e) => {
                        const filtered = filterInput(e.target.value, "number");
                        if (filtered) libsPerson.updatePerson("cpfcnpj", filtered)
                    }}
                />
            </div>
            <div>
                <Label>Tipo de Pessoa</Label>
                <InputDropdown
                    value={statesPerson.person.tipopessoa == "J" ? "Jurídica" : "Física"}
                    onSelect={(val) => libsPerson.updatePerson("tipopessoa", val[0])}
                    options={["Física", "Jurísica"]}
                />
            </div>
            <div>
                <Label>Logradouro</Label>
                <Input
                    name="title"
                    type="text"
                    value={statesPerson.person.logradouro}
                    onChange={(e) => {
                        const filtered = filterInput(e.target.value, "alphanumeric");
                        if (filtered) libsPerson.updatePerson("logradouro", filtered);
                    }}
                />
            </div>
            <div>
                <DatePicker
                    id="datanasc"
                    label="Data de Nascimento"
                    value={statesPerson.person.datanasc}
                    onChange={(dates) => {
                        if (dates.length > 0) {
                            libsPerson.updatePerson("datanasc", dates[0]);
                        }
                    }}
                />
            </div>
            <div>
                <Label>CEP</Label>
                <Input
                    name="cep"
                    type="text"
                    value={statesPerson.person.cep}
                    onChange={(e) => {
                        const filtered = filterInput(e.target.value, "number");
                        if (filtered) libsPerson.updatePerson("cep", filtered);
                    }}
                />
            </div>
            <div>
                <Label>Cidade</Label>
                <Input
                    name="cep"
                    type="text"
                    value={statesPerson.person.cidade}
                    onChange={(e) => {
                        const filtered = filterInput(e.target.value, "char");
                        if (filtered) libsPerson.updatePerson("cidade", filtered);
                    }}
                />
            </div>
            <div>
                <Label>E-mail</Label>
                <Input
                    name="cep"
                    type="text"
                    value={statesPerson.person.email}
                    onChange={(e) => { libsPerson.updatePerson("email", e.target.value) }}
                />
            </div>
            <div>
                <Label>Número</Label>
                <Input
                    name="cep"
                    type="text"
                    value={statesPerson.person.numero}
                    onChange={(e) => {
                        const filtered = filterInput(e.target.value, "number");
                        if (filtered) libsPerson.updatePerson("numero", filtered);
                    }}
                />
            </div>
            <div>
                <Label>Estado</Label>
                <InputDropdown
                    value={statesPerson.person.estado}
                    onSelect={(val) => libsPerson.updatePerson("estado", val)}
                    options={estadosBrasil}
                />
            </div>
            <div>
                <Label>Telefone</Label>
                <Input
                    name="title"
                    type="text"
                    value={statesPerson.person.telefone}
                    onChange={(e) => {
                        const filtered = filterInput(e.target.value, "number");
                        if(filtered) libsPerson.updatePerson("telefone", filtered);
                    }}
                />
            </div>
            <div>
                <Label>Bairro</Label>
                <Input
                    name="cep"
                    type="text"
                    value={statesPerson.person.bairro}
                    onChange={(e) => {
                        const filtered = filterInput(e.target.value, "char");
                        if (filtered) libsPerson.updatePerson("bairro", filtered);
                    }}
                />
            </div>
            <div>
                <Label>Estado Civil</Label>
                <Input
                    name="cep"
                    type="text"
                    value={statesPerson.person.estadocivil}
                    onChange={(e) => {
                        const filtered = filterInput(e.target.value, "char");
                        if(filtered) libsPerson.updatePerson("estadocivil", filtered);
                    }}
                />
            </div>

            {/* <div className="col-span-2">
                <label htmlFor="cadastrar-dados-bancarios" className="flex items-center gap-2">
                    <Checkbox checked={statesPerson.databank} onChange={createDataBank} />
                    <span className="text-sm">Cadastrar os dados bancários?</span>
                </label>
            </div> */}
            {/*{statesPerson.databank && 
                <>
                    <div>
                        <Label>Banco</Label>
                        <InputDropdownBank
                            value={statesPerson.person.databank.banco}
                            options={statesBanks.banks}
                            onSelect={(bank) => libsPerson.updateBank(bank)}
                        />
                    </div>
                    <div>
                        <Label>Tipo de Conta</Label>
                        <InputDropdown
                            value={statesPerson.person.databank.tipoconta == "P" ? "Poupança" : "Corrente"}
                            onSelect={(val) => {
                                libsPerson.updateDataBank("tipoconta", val[0])
                            }}
                            options={["Corrente", "Poupança"]}
                        />
                    </div>
                    <div>
                        <Label>Chave Pix</Label>
                        <Input
                            name="cep"
                            type="text"
                            value={statesPerson.person.databank.pix}
                            onChange={(e) => { libsPerson.updateDataBank("pix", e.target.value) }}
                        />
                    </div>
                    <div>
                        <Label>Agência</Label>
                        <Input
                            name="cep"
                            type="text"
                            value={statesPerson.person.databank.agencia}
                            onChange={(e) => { libsPerson.updateDataBank("agencia", e.target.value) }}
                        />
                    </div>
                    <div>
                        <Label>Conta</Label>
                        <Input
                            name="cep"
                            type="text"
                            value={statesPerson.person.databank.conta}
                            onChange={(e) => { libsPerson.updateDataBank("conta", e.target.value) }}
                        />
                    </div>
                </>
            }
            */}
        </>
    )
}