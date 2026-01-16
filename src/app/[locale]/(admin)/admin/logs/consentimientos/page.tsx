'use client';

import { useState } from 'react';
import {
  Cookie,
  Check,
  X,
  Search,
  RefreshCw,
  Clock,
  Shield,
  Eye,
  History,
  AlertCircle,
} from 'lucide-react';
import {
  useUserConsents,
  useConsentHistory,
  useSaveConsent,
  useWithdrawConsent,
  useWithdrawAllConsents,
} from '@/hooks/api/useAudit';
import { ConsentType, type IConsent } from '@/types/audit.types';
import { getConsentTypeLabel, formatRelativeDate } from '@/services/audit/audit.api';

const consentTypeDescriptions: Record<string, string> = {
  marketing: 'Permite el envío de comunicaciones promocionales y ofertas',
  analytics: 'Permite la recopilación de datos para análisis de uso',
  third_party: 'Permite compartir datos con socios comerciales',
  personalization: 'Permite personalizar la experiencia del usuario',
  cookies: 'Permite el uso de cookies no esenciales',
  terms_of_service: 'Aceptación de los términos de servicio',
  privacy_policy: 'Aceptación de la política de privacidad',
  data_processing: 'Consentimiento para el procesamiento de datos',
  newsletter: 'Suscripción al boletín informativo',
};

export default function ConsentsPage() {
  const [userId, setUserId] = useState('');
  const [searchUserId, setSearchUserId] = useState('');
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [selectedConsentType, setSelectedConsentType] = useState<ConsentType | null>(null);

  const { data: consents, isLoading, error, refetch } = useUserConsents(searchUserId);
  const { data: historyData, isLoading: isHistoryLoading } = useConsentHistory(
    searchUserId,
    selectedConsentType || undefined,
    { enabled: !!searchUserId && showHistoryModal }
  );

  const saveConsent = useSaveConsent();
  const withdrawConsent = useWithdrawConsent();
  const withdrawAllConsents = useWithdrawAllConsents();

  const handleSearch = () => {
    if (userId.trim()) {
      setSearchUserId(userId.trim());
    }
  };

  const handleToggleConsent = async (consent: IConsent) => {
    if (consent.granted) {
      await withdrawConsent.mutateAsync({
        userId: searchUserId,
        consentType: consent.consentType,
      });
    } else {
      await saveConsent.mutateAsync({
        userId: searchUserId,
        consentType: consent.consentType,
        granted: true,
      });
    }
    refetch();
  };

  const handleWithdrawAll = async () => {
    if (confirm('¿Estás seguro de retirar todos los consentimientos?')) {
      await withdrawAllConsents.mutateAsync({
        userId: searchUserId,
        reason: 'Solicitud del administrador',
      });
      refetch();
    }
  };

  const getConsentStatus = (consentType: ConsentType) => {
    const consent = consents?.find(c => c.consentType === consentType);
    return consent?.granted ?? false;
  };

  const getConsentData = (consentType: ConsentType) => {
    return consents?.find(c => c.consentType === consentType);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Cookie className="w-7 h-7 text-amber-500" />
            Gestión de Consentimientos
          </h1>
          <p className="text-gray-400 mt-1">
            Administra los consentimientos de usuarios según RGPD
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
        <label className="block text-sm text-gray-400 mb-2">Buscar usuario por ID</label>
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              placeholder="Ingresa el ID del usuario..."
              className="w-full bg-gray-700 text-white rounded-lg pl-10 pr-4 py-2 border border-gray-600 focus:border-amber-500 focus:outline-none"
            />
          </div>
          <button
            onClick={handleSearch}
            className="flex items-center gap-2 px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg transition-colors"
          >
            <Search className="w-4 h-4" />
            Buscar
          </button>
        </div>
      </div>

      {/* Consents Grid */}
      {searchUserId && (
        <>
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-500/20 rounded-lg">
                  <Check className="w-5 h-5 text-green-500" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Consentimientos otorgados</p>
                  <p className="text-xl font-bold text-white">
                    {consents?.filter(c => c.granted).length || 0}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-red-500/20 rounded-lg">
                  <X className="w-5 h-5 text-red-500" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Consentimientos denegados</p>
                  <p className="text-xl font-bold text-white">
                    {consents?.filter(c => !c.granted).length || 0}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-amber-500/20 rounded-lg">
                  <Shield className="w-5 h-5 text-amber-500" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Total tipos</p>
                  <p className="text-xl font-bold text-white">
                    {Object.keys(ConsentType).length}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3">
            <button
              onClick={() => refetch()}
              className="flex items-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              Actualizar
            </button>
            <button
              onClick={handleWithdrawAll}
              className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
            >
              <X className="w-4 h-4" />
              Retirar todos
            </button>
          </div>

          {/* Consents List */}
          <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <RefreshCw className="w-8 h-8 text-amber-500 animate-spin" />
              </div>
            ) : error ? (
              <div className="text-center py-12 text-red-400">
                Error al cargar consentimientos
              </div>
            ) : (
              <div className="divide-y divide-gray-700">
                {Object.values(ConsentType).map((consentType) => {
                  const consent = getConsentData(consentType);
                  const isGranted = consent?.granted ?? false;

                  return (
                    <div
                      key={consentType}
                      className="p-4 hover:bg-gray-700/30"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3">
                            <h3 className="text-white font-medium">
                              {getConsentTypeLabel(consentType)}
                            </h3>
                            <span className={`flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium ${
                              isGranted 
                                ? 'bg-green-500/20 text-green-400' 
                                : 'bg-gray-600 text-gray-400'
                            }`}>
                              {isGranted ? (
                                <>
                                  <Check className="w-3 h-3" />
                                  Otorgado
                                </>
                              ) : (
                                <>
                                  <X className="w-3 h-3" />
                                  No otorgado
                                </>
                              )}
                            </span>
                          </div>
                          <p className="text-gray-400 text-sm mt-1">
                            {consentTypeDescriptions[consentType]}
                          </p>
                          {consent && (
                            <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {isGranted 
                                  ? `Otorgado ${formatRelativeDate(consent.grantedAt)}`
                                  : consent.withdrawnAt 
                                    ? `Retirado ${formatRelativeDate(consent.withdrawnAt)}`
                                    : 'Sin datos'
                                }
                              </span>
                              {consent.policyVersion && (
                                <span>Versión: {consent.policyVersion}</span>
                              )}
                              {consent.expiresAt && (
                                <span className="flex items-center gap-1 text-yellow-500">
                                  <AlertCircle className="w-3 h-3" />
                                  Expira: {new Date(consent.expiresAt).toLocaleDateString()}
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                        
                        <div className="flex items-center gap-2 ml-4">
                          <button
                            onClick={() => {
                              setSelectedConsentType(consentType);
                              setShowHistoryModal(true);
                            }}
                            className="p-2 hover:bg-gray-600 rounded-lg transition-colors"
                            title="Ver historial"
                          >
                            <History className="w-4 h-4 text-gray-400" />
                          </button>
                          <button
                            onClick={() => consent && handleToggleConsent(consent)}
                            disabled={!consent}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                              isGranted
                                ? 'bg-red-600/20 text-red-400 hover:bg-red-600/30'
                                : 'bg-green-600/20 text-green-400 hover:bg-green-600/30'
                            } disabled:opacity-50 disabled:cursor-not-allowed`}
                          >
                            {isGranted ? 'Retirar' : 'Otorgar'}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </>
      )}

      {/* Empty State */}
      {!searchUserId && (
        <div className="bg-gray-800 rounded-lg border border-gray-700 py-16 text-center">
          <Cookie className="w-16 h-16 mx-auto text-gray-600 mb-4" />
          <h3 className="text-lg text-white mb-2">Busca un usuario</h3>
          <p className="text-gray-400">
            Ingresa el ID de un usuario para ver y gestionar sus consentimientos
          </p>
        </div>
      )}

      {/* History Modal */}
      {showHistoryModal && selectedConsentType && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-gray-800 rounded-lg p-6 w-full max-w-lg border border-gray-700 max-h-[80vh] overflow-y-auto">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <History className="w-5 h-5 text-amber-500" />
              Historial de {getConsentTypeLabel(selectedConsentType)}
            </h3>
            
            {isHistoryLoading ? (
              <div className="flex items-center justify-center py-8">
                <RefreshCw className="w-6 h-6 text-amber-500 animate-spin" />
              </div>
            ) : historyData && historyData.length > 0 ? (
              <div className="space-y-3">
                {historyData.map((record, index) => (
                  <div
                    key={index}
                    className={`p-3 rounded-lg border ${
                      record.granted 
                        ? 'bg-green-900/10 border-green-800' 
                        : 'bg-red-900/10 border-red-800'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {record.granted ? (
                          <Check className="w-4 h-4 text-green-400" />
                        ) : (
                          <X className="w-4 h-4 text-red-400" />
                        )}
                        <span className={record.granted ? 'text-green-400' : 'text-red-400'}>
                          {record.granted ? 'Consentimiento otorgado' : 'Consentimiento retirado'}
                        </span>
                      </div>
                      <span className="text-xs text-gray-500">
                        {new Date(record.createdAt).toLocaleString()}
                      </span>
                    </div>
                    {record.ipAddress && (
                      <p className="text-xs text-gray-500 mt-1">
                        IP: {record.ipAddress}
                      </p>
                    )}
                    {record.policyVersion && (
                      <p className="text-xs text-gray-500">
                        Versión de política: {record.policyVersion}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-400 text-center py-8">
                No hay historial disponible
              </p>
            )}

            <div className="flex justify-end mt-6">
              <button
                onClick={() => {
                  setShowHistoryModal(false);
                  setSelectedConsentType(null);
                }}
                className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
