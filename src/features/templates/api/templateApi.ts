import { api } from '@/lib/api'
import {
  Template,
  TemplatePlaceholder,
  CompilePreviewRequest,
  CompilePreviewResponse,
  CreateTemplateInput,
  UpdateTemplateInput,
} from '@/types/template'

type BackendTemplate = Template & {
  isSystem?: boolean
  latexCode?: string
}

function normalizeTemplate(raw: BackendTemplate): Template {
  return {
    ...raw,
    description: raw.description ?? '',
    isDefault: typeof raw.isDefault === 'boolean' ? raw.isDefault : Boolean(raw.isSystem),
    latexSource: raw.latexSource ?? raw.latexCode ?? '',
    placeholders: raw.placeholders ?? [],
  }
}

export const templateApi = {
  getTemplates: async () => {
    const list = await api.get<BackendTemplate[]>('/api/v1/templates')
    return Array.isArray(list) ? list.map(normalizeTemplate) : []
  },

  getTemplate: async (id: string) => {
    const tpl = await api.get<BackendTemplate>(`/api/v1/templates/${id}`)
    return normalizeTemplate(tpl)
  },

  getPlaceholders: (id: string) =>
    api.get<TemplatePlaceholder[]>(`/api/v1/templates/${id}/placeholders`),

  createTemplate: async (data: CreateTemplateInput) => {
    const payload = {
      name: data.name,
      description: data.description,
      category: data.category,
      latexCode: data.latexSource,
      latexSource: data.latexSource,
    }
    const tpl = await api.post<BackendTemplate>('/api/v1/templates', payload)
    return normalizeTemplate(tpl)
  },

  updateTemplate: async (id: string, data: UpdateTemplateInput) => {
    const payload = {
      ...(data.name !== undefined ? { name: data.name } : {}),
      ...(data.description !== undefined ? { description: data.description } : {}),
      ...(data.category !== undefined ? { category: data.category } : {}),
      ...(data.latexSource !== undefined
        ? { latexCode: data.latexSource, latexSource: data.latexSource }
        : {}),
    }
    const tpl = await api.put<BackendTemplate>(`/api/v1/templates/${id}`, payload)
    return normalizeTemplate(tpl)
  },

  deleteTemplate: (id: string) =>
    api.delete<{ success: boolean; message?: string }>(`/api/v1/templates/${id}`),

  duplicateTemplate: async (id: string, newName?: string) => {
    const tpl = await api.post<BackendTemplate>(`/api/v1/templates/${id}/duplicate`, { name: newName })
    return normalizeTemplate(tpl)
  },

  activateTemplate: (id: string) =>
    api.post<{ success: boolean; activeTemplateId: string }>(`/api/v1/templates/${id}/activate`),

  compilePreview: (id: string, req: CompilePreviewRequest) =>
    api.post<CompilePreviewResponse>(`/api/v1/templates/${id}/preview`, req),
}
