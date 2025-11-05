import Input from "@/components/form/input/InputField"
import TextArea from "@/components/form/input/TextArea"
import Label from "@/components/form/Label"
import { useLotes } from "@/context/context.lotes"

export const ContentModalLotes = () => {
    const { states, libs } = useLotes()

    return (
        <>
            <div className="col-span-2">
                <Label>Lote</Label>
                <Input
                    name="title"
                    type="text"
                    value={states.lote.lote}
                    onChange={(e) => libs.updateLote("lote", e.target.value)}
                />
            </div>
            <div className="col-span-2">
                <Label>Descrição</Label>
                <TextArea
                    value={states.lote.descricao}
                    onChange={(e) => libs.updateLote("descricao", e)}
                    rows={6}
                />
            </div>
        </>
    )
}