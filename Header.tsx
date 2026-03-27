import { Bell, AlignJustify } from "lucide-react";

const imgAvatarFoto = "https://www.figma.com/api/mcp/asset/fa216b28-94a9-4679-ade9-62be01b62a99";

function OrbikalLogo({ className }: { className?: string }) {
  return (
    <svg className={className} width="112" height="34" viewBox="0 0 112 34" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path fillRule="evenodd" clipRule="evenodd" d="M5.74368 16.5201C5.74368 9.94937 11.0703 4.62271 17.6411 4.62271C20.7965 4.62271 23.8227 5.87619 26.0539 8.10739C28.2851 10.3386 29.5386 13.3648 29.5386 16.5201C29.5386 23.0909 24.2119 28.4176 17.6411 28.4176C11.0703 28.4176 5.74368 23.0909 5.74368 16.5201ZM9.64621 16.5005C9.64621 20.916 13.2257 24.4954 17.6411 24.4954C22.0566 24.4954 25.636 20.916 25.636 16.5005C25.636 12.085 22.0566 8.50558 17.6411 8.50558C13.2257 8.50558 9.64621 12.085 9.64621 16.5005Z" fill="black"/>
      <circle cx="17.6406" cy="16.52" r="16" stroke="black" strokeWidth="1.04"/>
      <circle cx="2.46154" cy="21.0329" r="2.46154" fill="#116280"/>
      <circle cx="29.5386" cy="21.0329" r="2.46154" fill="#E24D56"/>
      <circle cx="14.7692" cy="9.54555" r="2.46154" fill="#EFA51E"/>
      <path d="M46.5517 18.5946C44.7851 18.5946 43.4549 19.147 42.5612 20.2518C41.6675 21.3549 41.2206 22.8423 41.2206 24.7041V31.6921H37.6406V15.3752H41.2206V18.6595C41.7767 17.6518 42.5768 16.7873 43.5536 16.1389C44.4666 15.5161 45.5519 15.1686 46.6712 15.1406L46.7439 18.5946H46.5517Z" fill="black"/>
      <path fillRule="evenodd" clipRule="evenodd" d="M65.0026 17.0449C63.4549 15.551 61.3483 14.7278 59.1634 14.7629C56.8969 14.7629 55.0509 15.8017 53.6252 17.8793V8.52002H50.0542V31.4458H53.6356V28.9728C55.3381 30.7857 57.2585 31.6921 59.397 31.6921C61.5327 31.6959 63.5721 30.8316 65.0182 29.3095C66.6506 27.6526 67.5196 25.4254 67.4265 23.137C67.4265 20.5987 66.6168 18.5529 65.0026 17.0449ZM55.0475 27.1229C54.0489 26.0816 53.5202 24.6976 53.5786 23.2776C53.5158 21.8368 54.031 20.4282 55.0164 19.3469C55.9206 18.3379 57.2391 17.7675 58.6185 17.7887C60.0153 17.7772 61.3506 18.3442 62.2881 19.3469C63.3262 20.4025 63.8867 21.8155 63.8453 23.2726C63.9048 24.7104 63.3401 26.1067 62.2881 27.1229C61.3277 28.0881 60.0026 28.6326 58.6185 28.6308C57.2599 28.6478 55.9592 28.0986 55.0475 27.1229Z" fill="black"/>
      <rect x="71.5708" y="15.1406" width="3.3103" height="16.5515" fill="black"/>
      <path d="M84.1021 31.6769H80.674V8.52002H84.1021V22.1268L90.7044 15.0746H95.1126L88.9332 21.6749L95.5704 31.6921H91.4109L86.5798 24.4216L84.0921 26.9602L84.1021 31.6769Z" fill="black"/>
      <path fillRule="evenodd" clipRule="evenodd" d="M108.07 32.2621H111.295V21.4027C111.295 19.2439 110.667 17.6643 109.412 16.664C108.017 15.6079 106.299 15.0719 104.553 15.148C102.021 15.1242 99.56 15.9868 97.5945 17.587L99.1784 19.8042C100.592 18.7562 102.287 18.1596 104.043 18.0923C106.533 18.0958 107.777 19.2164 107.777 21.4543V22.0885H103.2C101.116 22.0885 99.4613 22.501 98.2373 23.3261C97.0109 24.1529 96.314 25.5701 96.4065 27.049C96.3431 28.5688 96.978 30.0339 98.1293 31.0246C99.3442 32.043 100.892 32.574 102.475 32.5148C104.626 32.5983 106.694 31.674 108.07 30.0139V32.2621ZM107.777 24.5588V25.9871C107.808 26.9997 107.336 27.9617 106.517 28.555C105.664 29.1915 104.623 29.5253 103.56 29.5038C102.634 29.5578 101.713 29.3314 100.917 28.8541C100.295 28.4354 99.9366 27.722 99.9705 26.972C99.9705 25.3632 101.246 24.5588 103.797 24.5588H107.777Z" fill="black"/>
    </svg>
  );
}

interface HeaderProps {
  userInitial?: string;
  avatarUrl?: string;
  onNotification?: () => void;
  onMenu?: () => void;
}

export function Header({
  userInitial = "A",
  avatarUrl = imgAvatarFoto,
  onNotification,
  onMenu,
}: HeaderProps) {
  return (
    <header
      className="bg-white w-full flex items-center justify-between px-4 py-4"
      style={{ boxShadow: "0px 10px 20px 0px rgba(31,34,43,0.03)" }}
    >
      {/* ── LOGO ─────────────────────────────────────────── */}
      <OrbikalLogo className="h-[34px] w-auto" />

      {/* ── DERECHA ──────────────────────────────────────── */}
      <div className="flex items-center gap-4">

        {/* Iconos */}
        <div className="flex items-center gap-4">
          <button
            onClick={onNotification}
            className="w-6 h-6 flex items-center justify-center text-[#1f222b] hover:text-[#00008b] transition-colors"
            aria-label="Notificaciones"
          >
            <Bell className="w-5 h-5" />
          </button>
          <button
            onClick={onMenu}
            className="w-6 h-6 flex items-center justify-center text-[#1f222b] hover:text-[#00008b] transition-colors"
            aria-label="Menú"
          >
            <AlignJustify className="w-5 h-5" />
          </button>
        </div>

        {/* Divisor */}
        <div className="h-6 w-px bg-[#d5d6d8]" />

        {/* Avatares */}
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full overflow-hidden shrink-0">
            <img src={avatarUrl} alt="Usuario" className="w-full h-full object-cover" />
          </div>
          <div className="w-10 h-10 rounded-full bg-[#ffd166] flex items-center justify-center shrink-0">
            <span
              className="text-[24px] font-bold text-[#1f222b] leading-none"
              style={{ fontFamily: "Roboto, sans-serif" }}
            >
              {userInitial}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
