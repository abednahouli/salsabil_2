import { readFileSync } from 'fs'
import { join } from 'path'
import { siteConfigSchema, type SiteConfig } from '@/schemas/config'

let cachedConfig: SiteConfig | null = null

export function getSiteConfig(): SiteConfig {
  if (cachedConfig) {
    return cachedConfig
  }

  try {
    const configPath = join(process.cwd(), 'config', 'site.config.json')
    const configFile = readFileSync(configPath, 'utf-8')
    const configData = JSON.parse(configFile)
    
    const validatedConfig = siteConfigSchema.parse(configData)
    cachedConfig = validatedConfig
    return validatedConfig
  } catch (error) {
    console.error('Failed to load site config:', error)
    throw new Error('Invalid site configuration')
  }
}

export function clearConfigCache() {
  cachedConfig = null
}

