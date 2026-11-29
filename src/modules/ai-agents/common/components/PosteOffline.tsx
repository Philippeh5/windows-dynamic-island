import { useT } from "../../../../core/i18n";

/** Said above what can no longer be acted on. */
export function PosteOffline() {
	const t = useT();
	return (
		<p
			role="status"
			className="rounded-lg bg-[rgba(255,69,58,0.16)] px-2.5 py-1 text-[11.5px] font-[650] text-[#ff453a]"
		>
			{t("agents.poste.offline")}
		</p>
	);
}
